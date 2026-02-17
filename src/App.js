// Her bir butonun üzerine, içerikte yazan eyleme karşılık gelen satır içi/inline stiller ekleyin.
// Örneğin "Create" butonuna yeşil arka plan, "Update" butonuna turuncu arka plan, ve "Delete" butonuna kırmızı arka plan ekleyin.
// public klasöründe bulunan preview.png görselini inceleyin. Tasarımın beklenen halini göreceksiniz.
// Tailwind CSS kullanarak butonların hover durumunda farklı efektler eklemek için hangi class'ları kullanabilirsiniz?
export default function ButtonVariants() {
  return (
    <span className='flex flex-wrap justify-center gap-4 m-4'>
      <button className='bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded'>Create</button>
      <button className='bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded'>Update</button>
      <button className='bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded'>Delete</button>
      <div class="basis-full h-0"></div>
      <button className='bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded -m-5 w-80'>Testing Tailwind</button>
    </span>
  )
}
