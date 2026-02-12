function clickShowAllJobs() {
  const candidates = Array.from(document.querySelectorAll('div.mt-2.mb-n1'));

  candidates.forEach(div => {
    const text = div.textContent?.trim();
    if (text === 'Show all jobs') {
      div.click();
      console.log('Clicked:', div);
    }
  });
}

clickShowAllJobs();

setInterval(clickShowAllJobs, 2000);
