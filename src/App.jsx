import React from 'react'
import Card from './components/Card'

const App = () => {
  const arr = [
  {
    organization: 'Amazon',
    imgUrl: 'https://cdn0.iconfinder.com/data/icons/most-usable-logos/120/Amazon-1024.png',
    postedAt: '5 days ago',
    position: 'Senior UI/UX Designer',
    tags: ['Part Time', 'Senior level'],
    pay: '$120/hr',
    location: 'Mumbai, India'
  },
  {
    organization: 'Google',
    imgUrl: 'https://static.vecteezy.com/system/resources/previews/022/613/027/non_2x/google-icon-logo-symbol-free-png.png',
    postedAt: '5 days ago',
    position: 'Graphics Designer',
    tags: ['Part Time', 'Flexible Schedule'],
    pay: '$150-220k',
    location: 'Kochi, India'
  },
  {
    organization: 'Microsoft',
    imgUrl: 'https://toppng.com/uploads/preview/microsoft-logo-png-hd-11660471230b6nd5n6huh.png',
    postedAt: '2 days ago',
    position: 'Product Designer',
    tags: ['Full Time', 'Mid level'],
    pay: '$130/hr',
    location: 'Bangalore, India'
  },
  {
    organization: 'Meta',
    imgUrl: 'https://i.pinimg.com/736x/b7/06/fa/b706fa17832e8854ee125404a655f0df.jpg',
    postedAt: '1 day ago',
    position: 'UI Designer',
    tags: ['Part Time', 'Senior level'],
    pay: '$110/hr',
    location: 'Hyderabad, India'
  },
  {
    organization: 'Adobe',
    imgUrl: 'https://pngdownload.io/wp-content/uploads/2023/12/Adobe-Logo-PNG-Design-Brand-Transparent-jpg.webp',
    postedAt: '3 days ago',
    position: 'Creative Director',
    tags: ['Full Time', 'Senior level'],
    pay: '$180k/year',
    location: 'Pune, India'
  },
  {
    organization: 'Spotify',
    imgUrl: 'https://pngdownload.io/wp-content/uploads/2025/07/Spotify-Logo-Music-Streaming-Icon.avif',
    postedAt: '2 days ago',
    position: 'Visual Designer',
    tags: ['Remote', 'Flexible Schedule'],
    pay: '$100/hr',
    location: 'Remote, India'
  },
  {
    organization: 'Netflix',
    imgUrl: 'https://cdn-icons-png.flaticon.com/512/732/732228.png',
    postedAt: '6 days ago',
    position: 'Motion Graphics Artist',
    tags: ['Contract', 'Mid level'],
    pay: '$90/hr',
    location: 'Delhi, India'
  },
  {
    organization: 'Figma',
    imgUrl: 'https://cdn.iconscout.com/icon/free/png-256/free-figma-2296071-1912030.png',
    postedAt: '4 days ago',
    position: 'UX Researcher',
    tags: ['Full Time', 'Remote'],
    pay: '$140k/year',
    location: 'Chennai, India'
  },
  {
    organization: 'Canva',
    imgUrl: 'https://pngdownload.io/wp-content/uploads/2025/05/Canva-Logo-Design-Platform-Icon.webp',
    postedAt: '7 days ago',
    position: 'Interaction Designer',
    tags: ['Full Time', 'Mid level'],
    pay: '$95/hr',
    location: 'Ahmedabad, India'
  },
  {
    organization: 'IBM',
    imgUrl: 'https://www.ibm.com/brand/experience-guides/developer/b1db1ae501d522a1a4b49613fe07c9f1/01_8-bar-positive.svg',
    postedAt: 'Today',
    position: 'Design Systems Engineer',
    tags: ['Full Time', 'Senior level'],
    pay: '$160k/year',
    location: 'Noida, India'
  }
];


  return (
    <div className='parent'>
      {arr.map((element, index) => (
        <Card key={index} props={element} />
      ))}
    </div>
  )
}

export default App