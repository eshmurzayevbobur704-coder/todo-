import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { schema } from "./Success";
import { useAddProduct, useDeleteProduct, useGetProducts } from "./Quary";

export default function ProductForm() {
 const { data: products = [] } = useGetProducts();
  const mutation = useAddProduct();
  const deleteMutation = useDeleteProduct();


  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: any) => {
    mutation.mutate(data);
    reset();
  };

  const inputClass =
    "w-full bg-white border border-slate-200 text-slate-800 placeholder-slate-400 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50 transition-all";
  const labelClass = "block text-sm font-medium text-slate-600 mb-1.5";
  const errorClass = "text-red-500 text-xs mt-1";

  return (
    <div className="min-h-screen bg-slate-50 p-6 flex flex-col md:flex-row gap-8 justify-center items-start">
      {/* FORM */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-sm bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
      >
        <h2 className="text-xl font-semibold text-slate-800 mb-1">Yangi mahsulot</h2>
        <p className="text-sm text-slate-400 mb-6">Mahsulot ma'lumotlarini kiriting</p>

        {/* Kategoriya */}
        <div className="mb-4">
          <label className={labelClass}>Kategoriya</label>
          <select {...register("kategoriya")} className={inputClass} defaultValue="">
            <option value="">Kategoriyani tanlang</option>
            <option value="Kiyimlar">Kiyimlar</option>
            <option value="Elektronika">Elektronika</option>
            <option value="Oziq-ovqat">Oziq-ovqat</option>
          </select>
          {errors.kategoriya && (
            <p className={errorClass}>{String(errors.kategoriya.message)}</p>
          )}
        </div>

        {/* Nomi */}
        <div className="mb-4">
          <label className={labelClass}>Nomi</label>
          <input {...register("nomi")} placeholder="Masalan: Futbolka" className={inputClass} />
          {errors.nomi && <p className={errorClass}>{String(errors.nomi.message)}</p>}
        </div>

        {/* Narxi va Miqdor yonma-yon */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <label className={labelClass}>Narxi</label>
            <input type="number" {...register("narxi")} placeholder="0" className={inputClass} />
            {errors.narxi && <p className={errorClass}>{String(errors.narxi.message)}</p>}
          </div>
          <div>
            <label className={labelClass}>Miqdor</label>
            <input type="number" {...register("miqdor")} placeholder="0" className={inputClass} />
            {errors.miqdor && <p className={errorClass}>{String(errors.miqdor.message)}</p>}
          </div>
        </div>

        {/* Tavsif */}
        <div className="mb-6">
          <label className={labelClass}>Tavsif</label>
          <textarea
            {...register("description")}
            placeholder="Mahsulot haqida qisqacha..."
            className={`${inputClass} h-24 resize-none`}
          />
          {errors.description && (
            <p className={errorClass}>{String(errors.description.message)}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={mutation.isPending}
          className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium text-white text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {mutation.isPending ? "Yuborilmoqda..." : "Saqlash"}
        </button>

        {mutation.isError && (
          <p className="text-red-500 text-sm text-center mt-3">
            Xatolik yuz berdi, qayta urinib ko'ring
          </p>
        )}
      </form>

      {/* CARD LIST */}
      <div className="flex flex-wrap gap-4 max-w-lg">
        {products.length === 0 && (
          <div className="w-full py-10 text-center text-slate-400 text-sm">
            Hozircha mahsulot yo'q
          </div>
        )}

        {products &&
          products.map((p: any, index: number) => (
            <div
              key={index}
              className="w-64 bg-white border border-slate-100 p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-slate-800 font-semibold truncate">{p.nomi}</h3>
                <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">
                  {p.kategoriya}
                </span>
              </div>
              <div className="text-sm text-slate-500 space-y-1 border-t border-slate-100 pt-2 mt-2">
                <p>
                  Narxi: <span className="text-slate-800 font-medium">{p.narxi} $</span>
                </p>
                <p>
                  Miqdor: <span className="text-slate-800 font-medium">{p.miqdor} ta</span>
                </p>
              </div>
              {p.description && (
                <p className="text-xs text-slate-400 mt-2 line-clamp-2">{p.description}</p>
              )}
              <button
                onClick={() => deleteMutation.mutate(p.id)}
                disabled={deleteMutation.isPending}
                className="mt-3 w-full py-1 text-xs bg-pink-900/50 hover:bg-pink-600 text-pink-200 rounded transition-all"
              >
                {deleteMutation.isPending ? "O'chirilmoqda..." : "O'chirish"}
              </button>

            </div>
          ))}
      </div>
    </div>
  );
}