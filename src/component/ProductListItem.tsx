
export default function ProductListItem({ product, onClick }: { product: any; onClick: () => void }) {
  return (
    <div
      className="flex bg-white shadow-md rounded-lg overflow-hidden cursor-pointer"
      onClick={onClick}
    >
      <img src={product.imageUrls[0]} alt={product.title} className="w-[150px] h-[150px] object-cover" />
      <div className="p-4 flex flex-col justify-between flex-1">
        <div>
          <h2 className="text-xl font-semibold">{product.title}</h2>
          <p className="text-gray-600 text-sm mt-1">{product.description || 'No description available'}</p>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-lg font-bold">${product.price}</p>
          <button className="bg-[rgb(184,142,47)] text-white text-sm px-4 py-2 rounded-md">View</button>
        </div>
      </div>
    </div>
  )
}
