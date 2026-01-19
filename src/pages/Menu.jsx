import { motion } from 'framer-motion';

const Menu = () => {
  const menuSections = [
    {
      title: "Biryanis & Rice",
      items: [
        { name: "Chicken Biryani", price: "₹180" },
        { name: "Mutton Biryani", price: "₹220" },
        { name: "Egg Biryani", price: "₹140" },
        { name: "Ghee Rice", price: "₹100" },
        { name: "Fried Rice", price: "₹120" }
      ]
    },
    {
      title: "Non-Veg Main Course",
      items: [
        { name: "Beef Fry", price: "₹160" },
        { name: "Beef Curry", price: "₹150" },
        { name: "Chicken Fry", price: "₹140" },
        { name: "Chicken Curry", price: "₹130" },
        { name: "Fish Fry", price: "₹180" },
        { name: "Fish Curry", price: "₹190" },
        { name: "Prawns Fry", price: "₹240" },
        { name: "Prawns Curry", price: "₹230" },
        { name: "Squid Fry", price: "₹200" },
        { name: "Karimeen Pollichathu", price: "₹280" }
      ]
    },
    {
      title: "Porotta & Combos",
      items: [
        { name: "Porotta & Beef Curry", price: "₹120" },
        { name: "Porotta & Chicken Curry", price: "₹110" },
        { name: "Porotta & Egg Curry", price: "₹90" },
        { name: "Porotta & Vegetable Kurma", price: "₹85" },
        { name: "Chapathi & Chicken Curry", price: "₹100" },
        { name: "Appam & Stew", price: "₹95" }
      ]
    },
    {
      title: "Meals & Thalis",
      items: [
        { name: "Kerala Meals", price: "₹150" },
        { name: "Fish Meals", price: "₹180" },
        { name: "Chicken Meals", price: "₹160" },
        { name: "Vegetarian Meals", price: "₹130" },
        { name: "Special Sadya", price: "₹200" }
      ]
    },
    {
      title: "Starters & Snacks",
      items: [
        { name: "Chicken 65", price: "₹150" },
        { name: "Beef Cutlet", price: "₹50" },
        { name: "Fish Fingers", price: "₹160" },
        { name: "Chicken Lollipop", price: "₹140" },
        { name: "Prawns Fry (Starter)", price: "₹220" },
        { name: "Chicken Pakoda", price: "₹130" }
      ]
    },
    {
      title: "Vegetarian",
      items: [
        { name: "Paneer Butter Masala", price: "₹140" },
        { name: "Veg Fried Rice", price: "₹100" },
        { name: "Gobi Manchurian", price: "₹110" },
        { name: "Mixed Veg Curry", price: "₹90" },
        { name: "Dal Fry", price: "₹80" }
      ]
    }
  ];

  const floatingImages = [
    { src: '/food1.png', delay: 0, x: 10, y: 15, rotate: 5, duration: 25 },
    { src: '/food2.png', delay: 2, x: -15, y: 10, rotate: -8, duration: 30 },
    { src: '/food3.png', delay: 4, x: 12, y: -12, rotate: 6, duration: 28 },
    { src: '/food4.png', delay: 1, x: -10, y: 18, rotate: -5, duration: 32 },
    { src: '/food5.png', delay: 3, x: 15, y: -10, rotate: 7, duration: 26 },
    { src: '/food6.png', delay: 5, x: -12, y: 12, rotate: -6, duration: 29 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white py-24 px-6 lg:px-12 relative overflow-hidden">
      
      {/* Floating Background Images */}
      {floatingImages.map((img, idx) => (
        <motion.div
          key={idx}
          className="absolute opacity-10 pointer-events-none"
          style={{
            top: `${15 + idx * 12}%`,
            left: `${10 + idx * 15}%`,
            width: '350px',
            height: '350px'
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: 0.1,
            x: [0, img.x, -img.x, 0],
            y: [0, img.y, -img.y, 0],
            rotate: [0, img.rotate, -img.rotate, 0],
            scale: [1, 1.08, 0.92, 1]
          }}
          transition={{
            opacity: { duration: 1 },
            x: { duration: img.duration, repeat: Infinity, ease: "easeInOut" },
            y: { duration: img.duration, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: img.duration, repeat: Infinity, ease: "easeInOut" },
            scale: { duration: img.duration, repeat: Infinity, ease: "easeInOut" },
            delay: img.delay
          }}
        >
          <img 
            src={img.src} 
            alt="" 
            className="w-full h-full object-contain blur-[2px]"
          />
        </motion.div>
      ))}

      <div className="container mx-auto max-w-7xl relative z-10">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <div className="flex items-center gap-3 mt-10 justify-center mb-4">
            <div className="h-px w-12 bg-orange-700"></div>
            <p className="text-sm uppercase tracking-widest text-orange-700 font-semibold">
              Our Menu
            </p>
            <div className="h-px w-12 bg-orange-700"></div>
          </div>
          <h2 className="text-5xl lg:text-6xl font-serif text-orange-700 mb-4">
            Delicious Dishes
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Explore our selection of authentic Kerala cuisine, prepared with traditional recipes
          </p>
        </motion.div>

        {/* Menu Grid - 1 column mobile, 2 columns tablet/desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {menuSections.map((section, sectionIdx) => (
            <motion.div
              key={sectionIdx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: sectionIdx * 0.05 }}
              className="rounded-2xl p-6 lg:p-8"
            >
              <h3 className="text-2xl lg:text-3xl font-serif text-orange-700 mb-6 pb-3 border-b-2 border-orange-300">
                {section.title}
              </h3>
              <div className="space-y-2">
                {section.items.map((item, itemIdx) => (
                  <motion.div
                    key={itemIdx}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-20px" }}
                    transition={{ duration: 0.5, ease: "easeOut", delay: itemIdx * 0.03 }}
                    className="flex justify-between items-center py-3 border-b border-orange-200 last:border-0"
                  >
                    <span className="text-base lg:text-lg text-stone-800 font-medium">
                      {item.name}
                    </span>
                    <span className="text-lg lg:text-xl font-bold text-orange-700 ml-4">
                      {item.price}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mt-16 bg-orange-700 text-white rounded-2xl p-8"
        >
          <p className="text-lg font-serif">
            All prices are inclusive of taxes • Prices may vary
          </p>
        </motion.div>

      </div>
    </div>
  );
};

export default Menu;