import React, { useEffect, useState } from 'react'
import './personal.css'
import profileImg from './profile.png'

const defaultData = {
  name: 'Daniel Nardelli',
  username: '@nardelli_daniel',
  bio: 'Perfil pessoal simples e direto, com meus dados e foto de perfil.',
  location: 'Brasil',
  posts: 0,
  followers: 235,
  following: 203,
  about: 'Automodelismo, fotografia e conteúdo para redes sociais.',
  services: ['Automodelismo / Colecionáveis','Fotografia','Conteúdo e redes sociais'],
  website: '#',
  other: '#',
  img: profileImg
}

export default function PersonalLanding(){
  const [data, setData] = useState(defaultData)

  useEffect(()=>{
    try{
      const saved = JSON.parse(localStorage.getItem('personalLanding'))
      if(saved){
        if(!saved.img || saved.img === 'https://via.placeholder.com/240'){
          saved.img = profileImg
        }
        setData(prev => ({...prev, ...saved}))
      }
    }catch(e){console.warn('Não foi possível carregar localStorage:', e)}
  },[])

  useEffect(()=>{
    try{ localStorage.setItem('personalLanding', JSON.stringify(data)) }catch(e){console.warn(e)}
  },[data])

  const edit = () => {
    const name = prompt('Nome', data.name) || data.name
    const bio = prompt('Bio', data.bio) || data.bio
    const img = prompt('URL da foto de perfil (deixe vazia para placeholder)', data.img) || data.img
    const about = prompt('Sobre / descrição', data.about) || data.about
    const location = prompt('Localização', data.location) || data.location
    const servicesRaw = prompt('Serviços / interesses (separe por vírgula)', data.services.join(', ')) || data.services.join(', ')
    const website = prompt('Website (URL)', data.website) || data.website
    const other = prompt('Outro link (URL)', data.other) || data.other

    const services = servicesRaw.split(',').map(s=>s.trim()).filter(Boolean)
    setData(d => ({...d, name, bio, img, about, location, services, website, other}))
    alert('Conteúdo atualizado e salvo localmente.')
  }

  return (
    <div className="personal-root">
      <header className="pl-hero">
        <div className="pl-avatar">
          <img src={data.img || 'https://via.placeholder.com/240'} alt="perfil"/>
        </div>
        <div className="pl-headline">
          <h1>{data.name}</h1>
          <h3 className="pl-username">{data.username}</h3>
          <p className="pl-bio">{data.bio}</p>
          <p className="pl-location">Localização: {data.location}</p>

          <div className="pl-stats">
            <div className="pl-stat"><strong>{data.posts}</strong><span>Publicações</span></div>
            <div className="pl-stat"><strong>{data.followers}</strong><span>Seguidores</span></div>
            <div className="pl-stat"><strong>{data.following}</strong><span>Friends</span></div>
          </div>

          <div className="pl-actions">
            <a className="pl-btn" href={`https://www.instagram.com/${data.username.replace('@','')}`} target="_blank" rel="noreferrer">Instagram</a>
            <button className="pl-btn pl-edit" onClick={edit}>Editar</button>
          </div>
        </div>
      </header>

      <section className="pl-about">
        <h2>Sobre</h2>
        <p>{data.about}</p>
      </section>

      <section className="pl-services">
        <h2>Serviços / Interesses</h2>
        <ul>
          {data.services.map((s,i)=>(<li key={i}>{s}</li>))}
        </ul>
      </section>

      <footer className="pl-footer">
        <p>Localizado em {data.location} · Perfil público do Instagram</p>
      </footer>
    </div>
  )
}
