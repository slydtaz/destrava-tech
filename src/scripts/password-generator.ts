// Gerador de senha local. Nada é enviado nem salvo: usa crypto.getRandomValues
// do próprio navegador. Roda em qualquer página que tenha [data-pwgen].

type Cleanup = () => void;

export function setupPasswordGenerator(): void {
  let cleanup: Cleanup = () => {};

  const apply = (): void => {
    cleanup();
    const root = document.querySelector<HTMLElement>('[data-pwgen]');
    if (!root) {
      cleanup = () => {};
      return;
    }

    const output = root.querySelector<HTMLInputElement>('[data-pw-output]');
    const lengthInput = root.querySelector<HTMLInputElement>('[data-pw-length]');
    const lengthLabel = root.querySelector<HTMLElement>('[data-pw-length-label]');
    const status = root.querySelector<HTMLElement>('[data-pw-status]');
    const strengthBar = root.querySelector<HTMLElement>('[data-pw-strength-bar]');
    const strengthText = root.querySelector<HTMLElement>('[data-pw-strength]');
    const copyBtn = root.querySelector<HTMLButtonElement>('[data-pw-copy]');
    const generateBtn = root.querySelector<HTMLButtonElement>('[data-pw-generate]');
    const boxes = [...root.querySelectorAll<HTMLInputElement>('[data-pw-set]')];
    const fallback = root.querySelector<HTMLElement>('[data-pw-fallback]');
    if (!output || !lengthInput || !lengthLabel || !status || !strengthBar || !strengthText) return;

    const cryptoObj: Crypto | undefined = typeof window !== 'undefined' ? window.crypto : undefined;
    if (!cryptoObj?.getRandomValues) {
      fallback?.removeAttribute('hidden');
      generateBtn?.setAttribute('disabled', 'disabled');
      copyBtn?.setAttribute('disabled', 'disabled');
      cleanup = () => {};
      return;
    }

    const UPPER = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // sem I e O
    const LOWER = 'abcdefghijkmnopqrstuvwxyz'; // sem l
    const DIGITS = '23456789'; // sem 0 e 1
    const SYMBOLS = '!@#$%&*+-=?';

    // Inteiro uniforme em [0, max) sem viés de módulo (rejection sampling).
    const randomInt = (max: number): number => {
      if (max <= 0) return 0;
      const limit = Math.floor(0x100000000 / max) * max;
      const buf = new Uint32Array(1);
      let value = 0;
      do {
        cryptoObj.getRandomValues(buf);
        value = buf[0];
      } while (value >= limit);
      return value % max;
    };

    const pick = (chars: string): string => chars[randomInt(chars.length)];

    const selectedSets = (): string[] => {
      const sets: string[] = [];
      const upper = root.querySelector<HTMLInputElement>('[data-pw-set="upper"]');
      const lower = root.querySelector<HTMLInputElement>('[data-pw-set="lower"]');
      const digits = root.querySelector<HTMLInputElement>('[data-pw-set="digits"]');
      const symbols = root.querySelector<HTMLInputElement>('[data-pw-set="symbols"]');
      if (upper?.checked) sets.push(UPPER);
      if (lower?.checked) sets.push(LOWER);
      if (digits?.checked) sets.push(DIGITS);
      if (symbols?.checked) sets.push(SYMBOLS);
      return sets;
    };

    const makePassword = (length: number, sets: string[]): string => {
      const pool = sets.join('');
      const chars: string[] = [];
      // Garante pelo menos um caractere de cada conjunto selecionado.
      for (const set of sets) chars.push(pick(set));
      while (chars.length < length) chars.push(pick(pool));
      // Embaralha com Fisher-Yates usando o mesmo gerador seguro.
      for (let i = chars.length - 1; i > 0; i -= 1) {
        const j = randomInt(i + 1);
        [chars[i], chars[j]] = [chars[j], chars[i]];
      }
      return chars.slice(0, length).join('');
    };

    const strength = (length: number, poolSize: number): { label: string; pct: number } => {
      if (poolSize <= 0) return { label: 'Escolha ao menos um tipo de caractere', pct: 0 };
      const bits = Math.round(length * Math.log2(poolSize));
      if (bits < 50) return { label: `fraca (${bits} bits)`, pct: 25 };
      if (bits < 70) return { label: `razoável (${bits} bits)`, pct: 50 };
      if (bits < 100) return { label: `forte (${bits} bits)`, pct: 75 };
      return { label: `muito forte (${bits} bits)`, pct: 100 };
    };

    const render = (): void => {
      const length = Math.min(64, Math.max(8, Number(lengthInput.value) || 20));
      lengthLabel.textContent = String(length);
      const sets = selectedSets();
      if (sets.length === 0) {
        output.value = '';
        strengthBar.style.inlineSize = '0%';
        strengthText.textContent = 'Escolha ao menos um tipo de caractere';
        status.textContent = 'Nenhum tipo de caractere selecionado.';
        return;
      }
      const password = makePassword(length, sets);
      output.value = password;
      const poolSize = sets.join('').length;
      const s = strength(length, poolSize);
      strengthBar.style.inlineSize = `${s.pct}%`;
      strengthText.textContent = s.label;
      status.textContent = `Senha gerada com ${length} caracteres.`;
    };

    const onGenerate = (event: Event): void => {
      event.preventDefault();
      render();
      output.focus();
      output.select();
    };

    const onLength = (): void => {
      lengthLabel.textContent = String(lengthInput.value);
      render();
    };

    const onCopy = (): void => {
      if (!output.value) return;
      const done = (ok: boolean): void => {
        if (ok) {
          status.textContent = 'Senha copiada.';
          if (copyBtn) {
            const original = copyBtn.dataset.label ?? copyBtn.textContent ?? '';
            copyBtn.textContent = copyBtn.dataset.labelCopied ?? 'Copiado';
            window.setTimeout(() => {
              copyBtn.textContent = original;
            }, 2000);
          }
        } else {
          output.focus();
          output.select();
          status.textContent = 'Não foi possível copiar automaticamente. A senha está selecionada: copie com Ctrl+C.';
        }
      };
      const clip = navigator.clipboard;
      if (clip?.writeText) {
        void clip.writeText(output.value).then(
          () => done(true),
          () => done(false)
        );
      } else {
        done(false);
      }
    };

    lengthInput.addEventListener('input', onLength);
    for (const box of boxes) box.addEventListener('change', render);
    generateBtn?.addEventListener('click', onGenerate);
    copyBtn?.addEventListener('click', onCopy);

    render();

    cleanup = () => {
      lengthInput.removeEventListener('input', onLength);
      for (const box of boxes) box.removeEventListener('change', render);
      generateBtn?.removeEventListener('click', onGenerate);
      copyBtn?.removeEventListener('click', onCopy);
    };
  };

  document.addEventListener('astro:page-load', apply);
  document.addEventListener('astro:before-swap', () => {
    cleanup();
    cleanup = () => {};
  });
  if (document.readyState !== 'loading') apply();
}
