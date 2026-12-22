// Overpass sets its middle dot off-centre between words, so space it by hand
export default function Dot() {
  return (
    <>
      {' '}
      <span className="mr-1">·</span>{' '}
    </>
  )
}
