import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productSchema, type ProductForm } from "./Product";

interface Product extends ProductForm {
  id: number;
}

function Product() {
  const [products, setProducts] = useState<Product[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductForm>({
    resolver: zodResolver(productSchema),
  });

  const onSubmit = (data: ProductForm) => {
    setProducts((prev) => [...prev, { ...data, id: Date.now() }]);
    reset();
  };

 return (
    <div className="min-h-screen bg-gray-950 p-4 md:p-8 flex flex-col items-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        // p-6 (ichki bo'shliq), gap-4 (elementlar orasidagi masofa)
        className="w-full max-w-sm p-6 bg-gray-900 border border-purple-500/30 rounded-2xl shadow-[0_0_20px_rgba(168,85,247,0.2)] flex flex-col gap-4"
      >
        <h2 className="text-2xl font-bold text-white mb-2 text-center neon-text">Yangi Mahsulot</h2>

        {/* Maxsulot */}
        <div className="flex flex-col gap-1.5">
          <label className="text-purple-300 text-xs font-medium uppercase tracking-wider">Maxsulot nomi</label>
          <input
            {...register("maxsulot_nomi")}
            className="w-full px-4 py-2.5 bg-gray-950 text-white rounded-lg border border-purple-500/30 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/40 transition-all outline-none"
          />
          {errors.maxsulot_nomi && <p className="text-pink-500 text-[10px]">{errors.maxsulot_nomi.message}</p>}
        </div>

        {/* Kg */}
        <div className="flex flex-col gap-1.5">
          <label className="text-purple-300 text-xs font-medium uppercase tracking-wider">Kilogram</label>
          <select 
            {...register("kilogramm")} 
            className="w-full px-4 py-2.5 bg-gray-950 text-white rounded-lg border border-purple-500/30 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/40 transition-all outline-none"
          >
            <option value="">Tanlang</option>
            {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} kg</option>)}
          </select>
          {errors.kilogramm && <p className="text-pink-500 text-[10px]">{errors.kilogramm.message}</p>}
        </div>

        {/* Narxi */}
        <div className="flex flex-col gap-1.5">
          <label className="text-purple-300 text-xs font-medium uppercase tracking-wider">Narxi (so'm)</label>
          <input
            {...register("narxi")}
            className="w-full px-4 py-2.5 bg-gray-950 text-white rounded-lg border border-purple-500/30 focus:border-purple-400 focus:ring-2 focus:ring-purple-500/40 transition-all outline-none"
          />
          {errors.narxi && <p className="text-pink-500 text-[10px]">{errors.narxi.message}</p>}
        </div>

        <button
          type="submit"
          className="mt-2 w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-all hover:scale-[1.01] active:scale-[0.98]"
        >
          Saqlash
        </button>
      </form>

      {/* Jadval qismi */}
      {products.length > 0 && (
        <div className="w-full max-w-sm mt-8 rounded-xl border border-purple-500/20 overflow-hidden shadow-[0_0_15px_rgba(168,85,247,0.1)]">
          <table className="w-full text-white bg-gray-900/50">
            <thead className="bg-purple-900/40">
              <tr>
                <th className="px-4 py-3 text-left text-purple-300 text-xs font-semibold">Nomi</th>
                <th className="px-4 py-3 text-left text-purple-300 text-xs font-semibold">Narxi</th>
                <th className="px-4 py-3 text-left text-purple-300 text-xs font-semibold">Kg</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-500/10">
              {products.map((item) => (
                <tr key={item.id} className="hover:bg-purple-900/10 transition-colors">
                  <td className="px-4 py-3 text-sm">{item.maxsulot_nomi}</td>
                  <td className="px-4 py-3 text-sm">{item.narxi} so'm</td>
                  <td className="px-4 py-3 text-sm">{item.kilogramm} kg</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

}

export default Product;