
import React from 'react';
import { Product } from '../types';
import { ShoppingCart, ZoomIn, X } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [isZoomOpen, setIsZoomOpen] = React.useState(false);

  return (
    <>
      <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-50 overflow-hidden group">
        <div 
          className="aspect-square relative overflow-hidden bg-slate-100 cursor-zoom-in"
          onClick={() => setIsZoomOpen(true)}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/600x600?text=Foto+Indisponivel'; }}
          />
          <div className="absolute top-4 right-4">
             <span className="text-[10px] bg-white/90 backdrop-blur-sm text-[#d15b8d] px-3 py-1 rounded-full font-black uppercase tracking-widest shadow-sm">{product.category}</span>
          </div>
          
          {/* Overlay de Zoom ao Hover */}
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="bg-white/80 p-3 rounded-full backdrop-blur-md text-[#d15b8d] transform translate-y-4 group-hover:translate-y-0 transition-transform">
              <ZoomIn size={24} />
            </div>
          </div>
        </div>
        
        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-slate-900 font-black text-lg leading-tight uppercase tracking-tighter">{product.name}</h3>
            <p className="text-slate-500 text-xs line-clamp-2 mt-2 font-medium leading-relaxed">{product.description}</p>
          </div>
          <div className="flex items-center justify-between border-t border-slate-50 pt-4">
            <p className="text-2xl font-black text-[#d15b8d]">
              R$ {product.price.toFixed(2).replace('.', ',')}
            </p>
          </div>
          <button 
            onClick={() => onAddToCart(product)}
            className="w-full bg-black text-white py-4 rounded-2xl font-black uppercase text-xs tracking-[0.2em] flex items-center justify-center space-x-2 hover:bg-[#d15b8d] transition-all transform active:scale-95 shadow-lg"
          >
            <ShoppingCart size={18} />
            <span>No Carrinho</span>
          </button>
        </div>
      </div>

      {/* Modal de Zoom (Lightbox) */}
      {isZoomOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-8">
          <div 
            className="absolute inset-0 bg-black/95 backdrop-blur-sm cursor-pointer" 
            onClick={() => setIsZoomOpen(false)}
          />
          
          <button 
            onClick={() => setIsZoomOpen(false)}
            className="absolute top-6 right-6 z-[310] w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-all"
          >
            <X size={32} />
          </button>

          <div className="relative z-[310] max-w-4xl w-full max-h-full flex flex-col items-center">
            <img
              src={product.image}
              alt={product.name}
              className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl animate-in fade-in zoom-in duration-300"
              onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/1200x1200?text=Foto+Indisponivel'; }}
            />
            <div className="mt-6 text-center text-white">
              <h4 className="text-xl font-black uppercase tracking-widest">{product.name}</h4>
              <p className="text-pink-400 font-bold mt-1 uppercase text-xs tracking-[0.2em]">{product.category}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;
