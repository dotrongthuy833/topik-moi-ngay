(() => {
  'use strict';
  const tasks = new Map();
  const results = new Map();
  const labels = {
    blankA: 'Chỗ trống ㉠', blankB: 'Chỗ trống ㉡',
    content: 'Nội dung và yêu cầu đề', structure: 'Bố cục và triển khai',
    language: 'Từ vựng, ngữ pháp và văn phong'
  };
  const { rules, instruction, gradingResult } = window.TopikWritingRubric;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const automatic = location.hostname.endsWith('.chatgpt.site');

  function taskPayload(task, answer, enteredPrompt) {
    const prompt = (task.prompt || enteredPrompt).trim();
    if (!answer.trim()) throw Error('Hãy viết bài trước khi chấm.');
    if (!prompt) throw Error('Hãy dán đề tiếng Hàn và số liệu liên quan trước khi chấm.');
    if (answer.length > 6000 || prompt.length > 10000) throw Error('Đề hoặc bài làm vượt giới hạn nhập.');
    return { number: task.number, prompt, answer: answer.trim(), reference: task.reference || '' };
  }

  function render({ id, number, prompt = '', reference = '', selector, answer = '' }) {
    tasks.set(id, { id, number: Number(number), prompt, reference, selector, answer });
    return '<topik-writing-ai data-task="' + escape(id) + '"></topik-writing-ai>';
  }

  class WritingGrader extends HTMLElement {
    connectedCallback() {
      const task = tasks.get(this.dataset.task);
      if (!task || this.firstChild) return;
      const max = Object.values(rules(task.number)).reduce((sum, value) => sum + value, 0);
      this.innerHTML = `<section class="notice mt" aria-label="AI chấm bài">
        <h3>AI chấm bài · Câu ${task.number}</h3>
        <p class="small muted mt">Điểm luyện tập ước tính trên ${max}.</p>
        ${task.prompt ? '' : '<label class="field mt"><span class="field-label">Đề tiếng Hàn và dữ liệu trong hình nếu có</span><textarea rows="3" lang="ko" data-ai-prompt></textarea></label>'}
        ${automatic ? '<button type="button" class="btn primary mt" data-ai-action="submit">Chấm bằng AI</button><p class="small muted">Khi bấm chấm, đề và bài làm được gửi đến OpenAI.</p>' : ''}
        <details class="mt" ${automatic ? '' : 'open'}><summary>Chấm qua ChatGPT</summary>
          <p class="small mt">Sao chép đề và bài làm, dán vào ChatGPT, rồi đưa kết quả JSON về đây.</p>
          <div class="row wrap mt"><button type="button" class="btn secondary" data-ai-action="copy">Sao chép yêu cầu chấm</button>
          <a class="btn secondary" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">Mở ChatGPT</a></div>
          <div hidden data-ai-copybox><label class="field mt"><span class="field-label">Sao chép phần văn bản bên dưới</span><textarea rows="4" readonly></textarea></label></div>
          <label class="field mt"><span class="field-label">Dán kết quả JSON</span><textarea rows="3" maxlength="30000" data-ai-json></textarea></label>
          <button type="button" class="btn secondary" data-ai-action="import">Hiện điểm và nhận xét</button>
        </details>
        <p class="small mt" role="status" data-ai-status></p><div data-ai-result hidden></div>
      </section>`;
      const answerField = task.selector && document.querySelector(task.selector);
      const enteredPrompt = this.querySelector('[data-ai-prompt]');
      const status = this.querySelector('[data-ai-status]');
      const output = this.querySelector('[data-ai-result]');
      const payload = () => taskPayload(task, answerField?.value ?? task.answer, enteredPrompt?.value ?? '');
      const same = (a, b) => a.answer === b.answer && a.prompt === b.prompt;
      const display = result => {
        const limits = rules(task.number);
        output.innerHTML = `<h4>Điểm AI · ${Object.values(result.scores).reduce((sum, n) => sum + n, 0)}/${max}</h4>
          <ul>${Object.entries(limits).map(([key, limit]) => `<li>${labels[key]} · ${result.scores[key]}/${limit}</li>`).join('')}</ul>
          <p>${escape(result.summary)}</p>
          ${result.corrections.length ? `<h4>Lỗi cần sửa</h4><ol>${result.corrections.map(c => `<li><span lang="ko">${escape(c.original)}</span> → <strong lang="ko">${escape(c.revised)}</strong><p>${escape(c.reason)}</p></li>`).join('')}</ol>` : ''}
          <h4>Bản sửa gợi ý</h4><p class="ko" lang="ko" style="white-space:pre-wrap">${escape(result.rewrite)}</p>`;
        output.hidden = false;
      };
      const previous = results.get(task.id);
      if (previous) {
        if (enteredPrompt) enteredPrompt.value = previous.input.prompt;
        if (same(previous.input, { answer: (answerField?.value ?? task.answer).trim(), prompt: (task.prompt || enteredPrompt?.value || '').trim() })) display(previous.result);
      }
      const invalidate = () => {
        if (output.hidden) return;
        output.hidden = true;
        status.textContent = 'Bài hoặc đề đã thay đổi. Hãy chấm lại để cập nhật điểm.';
      };
      answerField?.addEventListener('input', invalidate, { signal: (this.cleanup = new AbortController()).signal });
      enteredPrompt?.addEventListener('input', invalidate);
      let copiedInput;
      this.addEventListener('click', async event => {
        const button = event.target.closest('[data-ai-action]');
        if (!button || button.disabled) return;
        button.disabled = true;
        status.textContent = '';
        try {
          const input = payload();
          let raw;
          if (button.dataset.aiAction === 'copy') {
            copiedInput = input;
            const prompt = instruction(input) + '\n\nDữ liệu bài làm (JSON):\n' + JSON.stringify(input, null, 2);
            try {
              await navigator.clipboard.writeText(prompt);
              status.textContent = 'Đã sao chép. Mở ChatGPT và dán để gửi chấm.';
            } catch {
              const box = this.querySelector('[data-ai-copybox]');
              box.hidden = false;
              const field = box.querySelector('textarea');
              field.value = prompt;
              field.select();
            }
            return;
          }
          if (button.dataset.aiAction === 'import') {
            if (copiedInput && !same(copiedInput, input)) throw Error('Bài hoặc đề đã thay đổi. Hãy sao chép yêu cầu mới và chấm lại.');
            raw = this.querySelector('[data-ai-json]').value;
            if (!raw.trim()) throw Error('Hãy dán kết quả JSON do ChatGPT trả về.');
          } else {
            status.textContent = 'AI đang chấm bài…';
            const response = await fetch('./api/writing-grade', {
              method: 'POST', headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(input), signal: AbortSignal.timeout(45000)
            });
            const data = await response.json().catch(() => null);
            if (!response.ok || !data?.result) {
              this.querySelector('details').open = true;
              throw Error(data?.error || 'Chưa chấm trực tiếp được. Bạn có thể dùng phần Chấm qua ChatGPT.');
            }
            raw = data.result;
          }
          if (!same(input, payload())) throw Error('Bài hoặc đề đã thay đổi trong lúc chấm. Hãy chấm lại.');
          let result;
          try { result = gradingResult(raw, input); }
          catch (error) {
            if (error instanceof SyntaxError) throw Error('Hãy dán toàn bộ JSON do ChatGPT trả về.');
            throw error;
          }
          results.set(task.id, { input, result });
          if (this.isConnected) display(result);
          status.textContent = '';
        } catch (error) {
          status.textContent = error.name === 'TimeoutError' ? 'AI phản hồi quá lâu. Hãy thử lại.' : error.message;
        } finally {
          button.disabled = false;
        }
      });
    }
    disconnectedCallback() { this.cleanup?.abort(); }
  }

  customElements.define('topik-writing-ai', WritingGrader);
  window.TopikWritingAI = { render };
})();
