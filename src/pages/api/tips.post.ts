import type { APIRoute } from 'astro';

// Limites rígidos (por IP + token de sessão).
const MAX_POR_HORA = 3;
const MAX_POR_DIA = 10;

// Armazenamento em memória (redefinido a cada deploy/cold start).
// Para produção com tráfego real, migrar para KV/DB ou delegar limite ao Make.
const tentativas = new Map<string, { hora: number[]; dia: number[] }>();

function agora() {
  return Date.now();
}

function janela(tempo: number, limite: number) {
  const agoraTs = agora();
  const corte = agoraTs - limite;
  return tempo.filter((t) => t > corte).push(agoraTs) && tempo.filter((t) => t > corte);
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { name, email, subject, message, sessionToken, page } = body as {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
      sessionToken?: string;
      page?: string;
    };

    if (!message || String(message).trim().length < 10) {
      return new Response(JSON.stringify({ ok: false, error: 'mensagem_curta' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Identificador de rate limit: IP quando disponível, senão token de sessão.
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
      request.headers.get('x-real-ip')?.trim() ??
      'desconhecido';
    const chave = `ip:${ip}|sessao:${sessionToken || 'sem-token'}`;

    const registro = tentativas.get(chave) || { hora: [], dia: [] };
    const agoraTs = agora();

    // Limpa janelas expiradas.
    registro.hora = registro.hora.filter((t) => agoraTs - t < 3_600_000);
    registro.dia = registro.dia.filter((t) => agoraTs - t < 86_400_000);

    if (registro.hora.length >= MAX_POR_HORA) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: 'limite_hora',
          mensagem:
            'Limite de 3 dicas por hora atingido. Tente novamente mais tarde.',
        }),
        { status: 429, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (registro.dia.length >= MAX_POR_DIA) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: 'limite_dia',
          mensagem:
            'Limite de 10 dicas por dia atingido. Tente novamente amanhã.',
        }),
        { status: 429, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Registra tentativa.
    registro.hora.push(agoraTs);
    registro.dia.push(agoraTs);
    tentativas.set(chave, registro);

    const payload = {
      name: name?.trim() || 'Anônimo',
      email: email?.trim() || '(não informado)',
      subject: subject || 'Dica',
      message: String(message).trim(),
      page: page ?? undefined,
      sentAt: new Date(agoraTs).toISOString(),
      ip,
      sessionToken: sessionToken ?? null,
    };

    const webhookUrl = import.meta.env.PUBLIC_TIPS_WEBHOOK_URL;
    if (webhookUrl) {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        return new Response(
          JSON.stringify({ ok: false, error: 'webhook_falhou' }),
          { status: 502, headers: { 'Content-Type': 'application/json' } }
        );
      }
    } else {
      // Sem webhook: apenas registra localmente (sem enviar e-mail do servidor).
      // O frontend faz fallback para mailto quando não há webhook configurado.
      console.info('[tips] Webhook não configurado. Dica recebida:', payload.subject);
    }

    return new Response(
      JSON.stringify({ ok: true, message: 'Dica recebida.' }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: 'erro_interno' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
