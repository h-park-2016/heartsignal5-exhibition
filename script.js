const contentContainer = document.getElementById('content');
const markdownPath = './content.md';

fetch(markdownPath)
  .then(response => {
    if (!response.ok) {
      throw new Error('Markdown 파일을 불러올 수 없습니다.');
    }
    return response.text();
  })
  .then(text => {
    contentContainer.innerHTML = marked.parse(text);
    contentContainer.classList.add('visible');
    animateMarkdown();
  })
  .catch(error => {
    contentContainer.innerHTML = `<p>문제가 발생했습니다: ${error.message}</p>`;
    contentContainer.classList.add('visible');
  });

function animateMarkdown() {
  const nodes = contentContainer.querySelectorAll('h2, h3, p, li');
  nodes.forEach((node, index) => {
    node.style.opacity = 0;
    node.style.transform = 'translateY(18px)';
    node.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    node.style.transitionDelay = `${index * 25}ms`;
    requestAnimationFrame(() => {
      node.style.opacity = 1;
      node.style.transform = 'translateY(0)';
    });
  });
}
