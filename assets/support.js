const copyButton = document.querySelector('[data-copy-email]');
const copyStatus = document.querySelector('[data-copy-status]');
const english = document.documentElement.lang === 'en';

if (copyButton && copyStatus && navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    copyStatus.textContent = '';
    try {
      await navigator.clipboard.writeText('moonslab.apps@gmail.com');
      copyStatus.textContent = english
        ? 'Email address copied.'
        : '이메일 주소를 복사했어요.';
    } catch {
      copyStatus.textContent = english
        ? 'Could not copy. Select the email address above and copy it manually.'
        : '복사하지 못했어요. 위 주소를 직접 선택해 복사해 주세요.';
    }
  });
}
