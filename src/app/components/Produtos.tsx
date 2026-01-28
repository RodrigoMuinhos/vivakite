import { Header } from "@/app/components/Header";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { ShoppingCart, Heart, Package, Shirt, Wind, ShieldCheck } from "lucide-react";
import { useState } from "react";
import lycraUV50Image from "@/assets/6a4b14cf0953701ff4ff84446bf37eb4338213a8.png";
import boardshortImage from "@/assets/8bfc2c0ea05c4cc78d8efb72fff710ac437e8638.png";
import camisetaLifestyleImage from "@/assets/5a735004bdba8ced0bacaeee3f385f6261df5a22.png";
import lycraFemininaImage from "@/assets/3edc3a217385f772cc3ab691aa920d236a469abf.png";
import camisetaFemininaImage from "@/assets/9c6e8d58d53d8e1b6440dfe76893fee7fa52d0a9.png";
import boardshortFemininoImage from "@/assets/435c35fb4a1d0b110d113084e09f3666e13b58c6.png";
import boneBucketPretoImage from "@/assets/ec9af44a79f0172fbe107e3af9bf6f3d46d3e668.png";
import boneBucketAzulImage from "@/assets/c170907b20f8ab87d37e40298fad7df742c28450.png";

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
  brands?: string[];
  features: string[];
}

export function Produtos() {
  const [selectedCategory, setSelectedCategory] = useState<string>("TODOS");

  const products: Product[] = [
    {
      id: 1,
      name: "LYCRA SURF UV50+",
      price: "$249",
      image: lycraUV50Image,
      category: "LYCRAS",
      brands: ["Awen Core", "Trinity Surf", "Line One"],
      features: [
        "Unissex",
        "Costura flat",
        "Poliamida + elastano",
        "Alta elasticidad y secagem rápida"
      ]
    },
    {
      id: 2,
      name: "BOARDSHORT SURF / LIFESTYLE",
      price: "$189",
      image: boardshortImage,
      category: "SHORTS",
      features: [
        "Secagem rápida",
        "Bolso com zíper invisível",
        "Símbolo discreto",
        "Cores sólidas: preto, areia, verde-água, azul profundo"
      ]
    },
    {
      id: 3,
      name: "CAMISETA LIFESTYLE",
      price: "$129",
      image: camisetaLifestyleImage,
      category: "CAMISAS",
      features: [
        "Algodão premium",
        "Streetwear",
        "Logo pequeno / símbolo grande",
        "Mar / Simbolismo / Qualidade"
      ]
    },
    {
      id: 4,
      name: "LYCRA FEMININA",
      price: "$229",
      image: lycraFemininaImage,
      category: "LYCRAS",
      brands: ["Awen Core", "Trinity Surf", "Line One"],
      features: [
        "Feminino",
        "Costura flat",
        "Poliamida + elastano",
        "Alta elasticidad y secagem rápida"
      ]
    },
    {
      id: 5,
      name: "CAMISETA FEMININA",
      price: "$149",
      image: camisetaFemininaImage,
      category: "CAMISAS",
      features: [
        "Algodão premium",
        "Streetwear",
        "Logo pequeno / símbolo grande",
        "Mar / Simbolismo / Qualidade"
      ]
    },
    {
      id: 6,
      name: "BOARDSHORT FEMININO",
      price: "$189",
      image: boardshortFemininoImage,
      category: "SHORTS",
      features: [
        "Secagem rápida",
        "Bolso com zíper invisível",
        "Símbolo discreto",
        "Cores sólidas: preto, areia, verde-água, azul profundo"
      ]
    },
    {
      id: 7,
      name: "BONÉ BUCKET PRETO",
      price: "$59",
      image: boneBucketPretoImage,
      category: "BONÉS",
      features: [
        "Algodão premium",
        "Estilo bucket",
        "Cor preta",
        "Logo Viva Kite Experience"
      ]
    },
    {
      id: 8,
      name: "BONÉ BUCKET AZUL",
      price: "$59",
      image: boneBucketAzulImage,
      category: "BONÉS",
      features: [
        "Algodão premium",
        "Estilo bucket",
        "Cor azul",
        "Logo Viva Kite Experience"
      ]
    },
  ];

  const categories = [
    { icon: <Package className="w-5 h-5 sm:w-6 sm:h-6" />, label: "TODOS" },
    { icon: <Shirt className="w-5 h-5 sm:w-6 sm:h-6" />, label: "CAMISAS" },
    { icon: <Wind className="w-5 h-5 sm:w-6 sm:h-6" />, label: "LYCRAS" },
    { icon: <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />, label: "SHORTS" },
    { icon: <Package className="w-5 h-5 sm:w-6 sm:h-6" />, label: "BONÉS" },
  ];

  // Filter products based on selected category
  const filteredProducts = selectedCategory === "TODOS" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#FAF5E0]">
      <Header />
      
      {/* Categories Bar */}
      <section className="bg-gradient-to-r from-[#E68B67] to-[#d67a56] py-6 sm:py-8 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex justify-center items-center gap-6 sm:gap-12 flex-wrap">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedCategory(cat.label)}
                className={`flex flex-col items-center gap-2 hover:scale-110 transition-all group ${
                  selectedCategory === cat.label ? 'scale-110' : ''
                }`}
              >
                <div className={`p-2.5 sm:p-3 rounded-full transition-all ${
                  selectedCategory === cat.label 
                    ? 'bg-white text-[#E68B67] shadow-xl' 
                    : 'text-white bg-white/20 group-hover:bg-white group-hover:text-[#E68B67]'
                }`}>
                  {cat.icon}
                </div>
                <span className={`text-[10px] sm:text-xs font-bold tracking-wide transition-all ${
                  selectedCategory === cat.label 
                    ? 'text-white scale-110' 
                    : 'text-white/80'
                }`}>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-14 sm:py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl sm:text-5xl font-bold mb-4 text-center text-[#087167]">PRODUCTOS PERSONALIZADOS</h1>
          <p className="text-center text-gray-600 mb-4 max-w-2xl mx-auto text-lg">
            Camisas, Lycras y Bonés con el logo Viva Kite Experience
          </p>
          <p className="text-center text-[#E68B67] font-bold mb-16 text-lg">
            ¡Lleva tu pasión por el kitesurf a donde vayas!
          </p>
          
          {/* 4 Products per Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:scale-105 group"
              >
                <div className="relative h-56 sm:h-72 overflow-hidden bg-gradient-to-br from-sky-50 to-blue-50">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <button className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-[#E68B67] hover:text-white transition-colors shadow-lg">
                    <Heart className="w-4 h-4" />
                  </button>
                  <div className="absolute top-3 left-3 bg-[#087167] text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    {product.category}
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="font-bold text-sm mb-3 line-clamp-2 min-h-[40px] text-gray-900">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-[#087167]">{product.price}</span>
                    <button className="bg-[#E68B67] text-white p-2.5 rounded-full hover:bg-[#d67a56] transition-colors shadow-lg hover:scale-110">
                      <ShoppingCart className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#087167] to-[#075b54] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">¿No encuentras lo que buscas?</h2>
          <p className="text-lg sm:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Contáctanos y te ayudaremos a encontrar el equipo perfecto para tu nivel y estilo
          </p>
          <button className="bg-[#E68B67] text-white px-8 sm:px-10 py-3.5 sm:py-4 rounded-full hover:bg-[#d67a56] transition-colors font-bold text-lg shadow-xl hover:scale-105">
            Contactar Ahora
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="bg-[#86C7D6]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="w-8 h-8 text-[#086C7D6]" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">Envío Rápido</h3>
              <p className="text-gray-600 text-sm">Recibe tu equipo en 3-5 días hábiles</p>
            </div>
            <div className="text-center">
              <div className="bg-[#E68B67]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="w-8 h-8 text-[#E68B67]" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">Garantía Total</h3>
              <p className="text-gray-600 text-sm">6 meses de garantía en todos los productos</p>
            </div>
            <div className="text-center">
              <div className="bg-[#087167]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-[#087167]" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">Soporte Experto</h3>
              <p className="text-gray-600 text-sm">Asesoramiento personalizado incluido</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-gray-400">© 2026 Viva Kite Experience. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}