const footers = ['Bog’lanish', 'Mualliflik huquqi', 'Qo‘llab-quvvatlash', 'Yordam']
const randomFooter = footers[Math.floor(Math.random() * footers.length)]

export default function Footer() {
  return (
    <footer className="component footer">
      <h2>{randomFooter}</h2>
      <p>Bu yerda sayt bo‘yicha qo‘shimcha ma’lumotlar yoki kontaktlar bo‘lishi mumkin.</p>
    </footer>
  )
}
