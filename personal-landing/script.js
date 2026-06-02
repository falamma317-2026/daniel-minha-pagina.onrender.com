// Script simples para editar o conteúdo da landing page localmente
document.addEventListener('DOMContentLoaded',()=>{
  const editBtn=document.getElementById('edit-btn');
  const nameEl=document.getElementById('name');
  const bioEl=document.getElementById('bio');
  const imgEl=document.getElementById('profile-img');
  const aboutEl=document.getElementById('about-text');
  const emailLink=document.getElementById('email-link');
  const igLink=document.getElementById('ig-link');
  const igBtn=document.getElementById('ig-btn');
  const usernameEl=document.getElementById('username');
  const locationEl=document.getElementById('location');
  const servicesList=document.getElementById('services-list');
  const linkWebsite=document.getElementById('link-website');
  const linkOther=document.getElementById('link-other');

  // carrega dados do localStorage, se houver
  try{
    const saved=JSON.parse(localStorage.getItem('personalLanding'))||{};
    if(saved.name) nameEl.textContent=saved.name;
    if(saved.bio) bioEl.textContent=saved.bio;
    if(saved.img) imgEl.src=saved.img;
    else imgEl.src = imgEl.src || 'profile.jpg';
    if(saved.location) locationEl.textContent = 'Localização: ' + saved.location;
    if(saved.services && Array.isArray(saved.services)){
      servicesList.innerHTML = '';
      saved.services.forEach(s=>{const li=document.createElement('li');li.textContent=s;servicesList.appendChild(li)});
    }
    if(saved.website) linkWebsite.href = saved.website;
    if(saved.other) linkOther.href = saved.other;
    if(saved.about) aboutEl.textContent=saved.about;
    if(saved.email){ emailLink.href='mailto:'+saved.email; emailLink.textContent=saved.email }
    if(saved.ig){ igLink.href=saved.ig; igLink.textContent=saved.ig.replace(/https?:\/\//,''); igBtn.href=saved.ig }
  }catch(e){console.warn('Erro ao carregar dados:',e)}

  editBtn.addEventListener('click',()=>{
    const name=prompt('Nome (ex: Daniel Nardelli)', nameEl.textContent) || nameEl.textContent;
    const bio=prompt('Bio curta (aparecerá abaixo do nome)', bioEl.textContent) || bioEl.textContent;
    const img=prompt('URL da foto de perfil (URL direta da imagem)', imgEl.src) || imgEl.src;
    const about=prompt('Texto da seção Sobre', aboutEl.textContent) || aboutEl.textContent;
    const email=prompt('Email de contato', emailLink.textContent) || emailLink.textContent;
    const ig=prompt('URL do Instagram (ex: https://www.instagram.com/username)', igLink.href) || igLink.href;
    const location=prompt('Localização (ex: Brasil)', (locationEl && locationEl.textContent.replace('Localização: ','') ) || 'Brasil') || 'Brasil';
    const services=prompt('Serviços / interesses (separe por vírgula)', '') || '';
    const website=prompt('URL do website (opcional)', linkWebsite.href) || linkWebsite.href;
    const other=prompt('Outro link (opcional)', linkOther.href) || linkOther.href;
    const usernamePrompt = ig.replace(/https?:\/\//,'').replace(/www\./,'').replace('instagram.com/','').replace(/\/.*/,'');


    nameEl.textContent = name;
    bioEl.textContent = bio;
    imgEl.src = img;
    aboutEl.textContent = about;
    emailLink.href = 'mailto:'+email;
    emailLink.textContent = email;
    igLink.href = ig;
    igLink.textContent = '@' + (usernamePrompt || igLink.textContent.replace(/https?:\/\//,''));
    igBtn.href = ig;
    if(usernameEl) usernameEl.textContent = '@' + (usernamePrompt || usernameEl.textContent.replace('@',''));
    if(locationEl) locationEl.textContent = 'Localização: ' + location;
    // atualizar serviços
    servicesList.innerHTML = '';
    const servicesArr = services.split(',').map(s=>s.trim()).filter(Boolean);
    if(servicesArr.length===0){servicesArr.push('Automodelismo / Colecionáveis','Fotografia')}
    servicesArr.forEach(s=>{const li=document.createElement('li');li.textContent=s;servicesList.appendChild(li)});
    if(website) linkWebsite.href = website;
    if(other) linkOther.href = other;

    const toSave={name,bio,img,about,email,ig,location,services:servicesArr,website,other};
    try{ localStorage.setItem('personalLanding', JSON.stringify(toSave)); alert('Conteúdo atualizado e salvo localmente.') }catch(e){alert('Não foi possível salvar localmente: '+e)}
  });
});
