import { ShoppingCart } from "lucide-react";

import TitleComponent from "./components/title.component";
import Card from "./components/card";
import CardDeux from "./components/carddeux";
import { listCarddeux, listCards, menuList } from "./data/data";
import { Facebook, Twitter, Instagram } from "lucide-react";

function App() {
  return (
    <>
      <nav className="flex justify-between items-center px-8 py-4">
        <ul className="flex gap-4">
          {menuList.map((menu) => (
            <li
              className={`text-lg font-bold ${menu.color ? menu.color : "text-pink-500"}`}
            >
              <a href={menu.lien}>{menu.name}</a>
            </li>
          ))}
        </ul>

        <img src="/public/images/imgi_1_logo-regular.png" alt="" />

        <div className="flex items-center gap-8">
          <button className="flex gap-2 relative items-center">
            <span>F cfa 00</span>
            <ShoppingCart strokeWidth={1.5} className="size-8" />
            <span className="bg-black absolute -top-1 min-w-5 h-5 flex items-center justify-center -right-3 text-white p-1 rounded-full text-xs">
              0
            </span>
          </button>
          <button>Se connecter</button>
        </div>
      </nav>
      <section className="bg-[#FAEDEB] mx-8 flex items-center justify-center">
        <div className="space-y-8">
          <h5>Women</h5>
          <h1 className="text-6xl font-bold max-w-md">
            Élégant. Moderne. Génial.
          </h1>
          <button className="bg-black px-6 py-4 text-white">
            Shop collection
          </button>
        </div>

        <div className="bg-[url(public/images/imgi_99_hero-bg.png)] bg-contain">
          <img
            src="public/images/imgi_2_hero.png"
            className="h-150 w-full object-cover"
            alt=""
          />
        </div>
      </section>
      <section className="my-20 mx-8 space-x-8">
        <TitleComponent
          Subtitle="Summer collection"
          Title="T-shirt les plus populaire"
        />

        <div className="grid grid-cols-4 gap-4 mt-10">
          {listCards.slice().map((card, index) => (
            <Card card={card} key={index} />
          ))}
        </div>
      </section>
      <section className="flex my-20 mx-8 gap-8 ">
        <div className="w-1/2 flex-col ">
          <div className="flex-1">
            <img
              src="/public/images/imgi_7_collection-02.jpg"
              alt=""
              className="w-full h-100 object-cover"
            />
          </div>
          <div className="px-10 py-8 gap-6 flex flex-col items-center">
            <TitleComponent
              Subtitle="Men"
              Title="The base collection - Ideal every day."
            />
            <button className="bg-black px-6 py-4 text-white">Shop Now</button>
          </div>
        </div>
        <div className="w-1/2">
          <img
            src="/public/images/imgi_101_collection-01.jpg"
            alt=""
            className="w-full h-150 object-cover"
          />
        </div>
      </section>
      <section className="my-20 mx-8 bg-[url(public/images/imgi_102_bg-01.jpg)] brightness-70 bg-fixed h-screen bg-center bg-cover flex items-center justify-center ">
        <div className="text-center">
          <TitleComponent
            Subtitle="Summer collection"
            Title="T-shirt les plus populaire"
            color="text-white"
          />
          <p className="text-xl mt-2 text-white text-center font-semibold">
            {" "}
            Find your unique style.{" "}
          </p>
          <button className="bg-black px-6 py-4 text-white mt-3">
            Shop Now
          </button>
        </div>
      </section>

      <section className="my-20 mx-8 space-x-8">
        <TitleComponent Subtitle="Summer collection" Title="On Sale T-Shirts" />
        <div className="grid grid-cols-4 gap-4 mt-10">
          {listCarddeux.map((card, index) => (
            <CardDeux card={card} key={index} />
          ))}
        </div>
      </section>

      <section className="flex my-20 mx-8 gap-6">
        <div className="w-1/2 relative">
          <img
            src="public/images/imgi_74_cat-men.jpg"
            alt=""
            className="w-full h-180 object-cover"
          />
          <div className="absolute mx-4 my-8 bottom-0 left-0 right-0 bg-white/80 py-1 cursor-pointer">
            <h3 className="text-center font-bold">MEN</h3>
            <h5 className="text-center text-sm font-medium text-gray-700">
              5 PRODUITS
            </h5>
          </div>
        </div>

        <div className="w-1/2 relative">
          <img
            src="public/images/imgi_80_cat-women.jpg"
            alt=""
            className="w-full h-180 object-cover"
          />
          <div className="absolute mx-4 my-8 bottom-0 left-0 right-0 bg-white/80 py-1 cursor-pointer">
            <h3 className="text-center font-bold">WOMEN</h3>
            <h5 className="text-center text-sm font-medium text-gray-700">
              5 PRODUITS
            </h5>
          </div>
        </div>
      </section>

      <footer>
        <section className="bg-[#FAEDEB] mx-8 py-36 flex flex-col items-center gap-8">
          <div className="text-center">
            <h4 className="text-black font-medium text-2xl">
              Subscribe To Get Offers In Your Inbox
            </h4>
            <p className="text-gray-500 mt-3">
              Lorem ipsum dolor sit amet, adipiscing elit sed do eiusmod
              condimentum
            </p>
          </div>

          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Your Email Address *"
              className="px-4 w-96 border border-red-500 rounded-lg font-medium text-lg"
            />
            <button className="bg-black text-white rounded-lg font-medium text-lg px-20 py-3">
              Subscribe
            </button>
          </div>

          <ul className="flex gap-6">
            {menuList.map((menu) => (
              <li className={`text-lg font-semibold text-gray-600`}>
                <a href={menu.lien}>{menu.name}</a>
              </li>
            ))}
          </ul>

          <div className="flex gap-4">
            <div className="bg-white p-2">
              <Facebook />
            </div>
            <div className="bg-white p-2">
              <Twitter />
            </div>
            <div className="bg-white p-2">
              <Instagram />
            </div>
          </div>
        </section>

        <div className="bg-black text-white text-center py-18">
          <p>Copyright © 2026 T-Shirts Store | Powered by T-Shirts Store</p>
        </div>
      </footer>
    </>
  );
}
export default App;
 