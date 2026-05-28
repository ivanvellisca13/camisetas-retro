import sneakersData from '../../data/sneakers.json'

export default function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate')
  res.status(200).json(sneakersData)
}
