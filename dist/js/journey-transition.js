// Only the opening note uses this transition. Later chapters stay responsive.
export function revealJourney(app,bar,show){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){show();return}
  const veil=document.createElement('div');
  veil.className='journey-veil';
  veil.setAttribute('aria-hidden','true');
  veil.innerHTML='<span>✦</span>';
  document.body.append(veil);
  document.body.classList.add('journey-entering');
  app.inert=true;bar.inert=true;app.setAttribute('aria-busy','true');
  // Commit the transparent first frame, then dissolve to the snowy green veil.
  void veil.offsetWidth;
  veil.classList.add('visible');
  setTimeout(()=>{
    try{show()}finally{
      veil.classList.add('leaving');
      setTimeout(()=>{
        veil.remove();document.body.classList.remove('journey-entering');
        app.inert=false;bar.inert=false;app.removeAttribute('aria-busy');
      },1150);
    }
  },740);
}
