
import './categoria.css'

import imagemBolsa from '../assets/categoria-bolsa.jpg'
import imagemAmigurumi from '../assets/amigurumi.jpg'
import imagemCarteira from '../assets/carteira.jpg'
import imagemCasa from '../assets/categoria-casa.jpg'

const categorias = [
  {
    name: 'Bolsas',
    description: 'Peças para acompanhar você',
    image: imagemBolsa,
  },
  {
    name: 'Amigurumis',
    description: 'Pequenos detalhes cheios de carinho',
    image: imagemAmigurumi,
  },
  {
    name: 'Carteiras',
    description: 'Praticidade feita à mão',
    image: imagemCarteira,
  },
  {
    name: 'Casa & decoração',
    description: 'Detalhes que deixam tudo mais especial',
    image: imagemCasa,
  },
]

export default function sessoes() {
  return (
    <section className="categorias">
      <div className="categorias-heading">
        <span>NOSSAS CRIAÇÕES</span>
        <h2>Explore nossas categorias</h2>
        <p>Encontre uma peça feita especialmente para você.</p>
      </div>

      <div className="categorias-grid">
        {categorias.map((categoria) => (
          <div className="categoria-card" key={categoria.name}>
            <img src={categoria.image} alt={categoria.name} />

            <div className="categoria-info">
              <h3>{categoria.name}</h3>
              <p>{categoria.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
