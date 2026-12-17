import Section1 from "./components/section1/Section1"
// import Section2 from "./components/section2/Section2"
const App = () => {


const Users = [
  { 
    img: 'https://i.pinimg.com/originals/81/0f/c7/810fc7d4cfd45019175e6e12fd3c0c9e.png',
    intro: '',
    tag: 'Satisfied',
  },
  { 
    img: 'https://i.pinimg.com/1200x/51/20/b5/5120b50718ef29708906bd5aea4c089e.jpg',
    intro: '',
    tag: 'Not Satisfied',
  },
  { 
    img: 'https://i.pinimg.com/originals/e5/5f/5d/e55f5dee698d4a0fdbcc6c9b27f98f75.png',
    intro: '',
    tag: 'Neutral',
  },
  { 
    img: 'https://i.pinimg.com/736x/39/60/bf/3960bf109804bb46c19fe7ed56215eeb.jpg',
    intro: '',
    tag: 'Neutral',
  }
  
]
  return (
    <div>
      <Section1 users={Users} />
    </div>
  )
}

export default App

