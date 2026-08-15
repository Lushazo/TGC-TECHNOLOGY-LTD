(async function(){
  try {
    const response = await fetch('content/site.json', {cache:'no-store'});
    if (!response.ok) throw new Error('Content file unavailable');
    window.TGC = await response.json();
  } catch (error) {
    console.warn('Using legacy site configuration:', error);
    const fallback = document.createElement('script');
    fallback.src = 'site-config.js';
    fallback.onload = () => loadApp();
    document.head.appendChild(fallback);
    return;
  }
  loadApp();

  function loadApp(){
    const C = window.TGC || {};
    const theme = C.theme || {};
    const vars = {
      '--blue': theme.primaryColor,
      '--cyan': theme.accentColor,
      '--navy': theme.backgroundColor,
      '--navy2': theme.surfaceColor,
      '--ink': theme.textColor,
      '--muted': theme.mutedTextColor
    };
    Object.entries(vars).forEach(([name,value]) => { if(value) document.documentElement.style.setProperty(name,value); });
    if (C.branding?.favicon) document.querySelector('link[rel="icon"]').href = C.branding.favicon;
    const app = document.createElement('script');
    app.src = 'one-page.js';
    document.body.appendChild(app);
  }
})();
