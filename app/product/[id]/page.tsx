import Link from 'next/link'

const products = [
  { 
    id: 1, 
    title: "MacBook Pro", 
    price: 45900, 
    description: "แล็ปท็อปพลังแรงด้วยชิป M3 รุ่นใหม่ล่าสุด ขุมพลังสำหรับการทำงานระดับโปร ไม่ว่าจะเป็นงานเขียนโค้ด (Dev), ตัดต่อวิดีโอ 4K/8K หรือเรนเดอร์ 3D ก็ลื่นไหลไม่มีสะดุด มาพร้อมจอภาพ Liquid Retina XDR ที่คมชัดสมจริง แบตเตอรี่ใช้งานได้ยาวนานสูงสุด 22 ชั่วโมง",
    image: "/image/macbookpro.png" 
  },
  { 
    id: 2, 
    title: "iPhone 15", 
    price: 32900, 
    description: "สมาร์ทโฟนที่มาพร้อมดีไซน์ใหม่และพอร์ต USB-C เพื่อความสะดวกสบายยิ่งขึ้น หน้าจอ Super Retina XDR สว่างสู้แสง พร้อม Dynamic Island ที่ช่วยให้คุณไม่พลาดทุกการแจ้งเตือน กล้องหลัก 48MP ถ่ายภาพคมชัดระดับมือโปร และชิป A16 Bionic ที่เร็วแรง เล่นเกมและใช้งานแอปพลิเคชันหนักๆ ได้อย่างลื่นไหล",
    image: "/image/iphone15.png"
  },
  { 
    id: 3, 
    title: "iPad Air", 
    price: 23900, 
    description: "ดีไซน์บางเบา สวยงาม พกพาสะดวก เหมาะสำหรับนักเรียน นักศึกษา และวัยทำงาน ขับเคลื่อนด้วยขุมพลังชิป M2 ที่เร็วแรง รองรับการทำงานหลายแอปพร้อมกัน (Multitasking) หน้าจอ Liquid Retina สีสวยคมชัด รองรับ Apple Pencil และ Magic Keyboard เปลี่ยนแท็บเล็ตให้กลายเป็นคอมพิวเตอร์พกพาได้ทันที",
    image: "/image/ipadair.png"
  },
]

export default async function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = products.find((p) => p.id === Number(id))

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-10">
        <h1 className="text-2xl font-bold text-red-500 mb-4">ไม่พบสินค้า</h1>
        <Link href="/" className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition">
          กลับหน้าหลัก
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-4xl mx-auto">
      <Link href="/" className="inline-flex items-center text-gray-500 hover:text-blue-600 mb-6 transition">
        <span className="mr-2">←</span> กลับไปหน้าเเรก
      </Link>
      <div className="bg-white border rounded-2xl p-6 md:p-10 shadow-lg grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center h-64 md:h-auto">
          <img 
            src={product.image} 
            alt={product.title} 
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{product.title}</h1>
          <p className="text-2xl text-blue-600 font-semibold mb-6">฿{product.price.toLocaleString()}</p>
          
          <div className="space-y-4">
            <h3 className="font-bold text-gray-700 uppercase tracking-wide text-sm">รายละเอียดสินค้า</h3>
            <p className="text-gray-600 leading-relaxed">{product.description}</p>
          </div>
          
          <div className="mt-8 pt-6 border-t border-gray-100">
            <button className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-blue-700 transition shadow-md active:scale-95 transform duration-200">
              ใส่ตะกร้าสินค้า
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}