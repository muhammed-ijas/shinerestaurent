import { motion } from 'framer-motion';
import { Clock, MapPin, Phone, Utensils, Award, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  const locations = [
    {
      name: "Poonoor",
      image: "/poonoor1.webp",
      address: "SH34, Near South Indian Bank",
      hours: "6:30 AM – 12:00 AM",
      phone: "+91 98765 43210",
      mapUrl: "https://maps.app.goo.gl/e9qd2EKySDDdSUuj6?g_st=aw"
    },
    {
      name: "Thamarassery",
      image: "/tamarassery1.webp",
      address: "NH 212, Near Old Bus Stand",
      hours: "7:00 AM – 12:00 AM",
      phone: "+91 98765 43210",
      mapUrl: "https://maps.app.goo.gl/xee5kER6KHtrrucR9?g_st=aw"
    }
  ];

  const stats = [
    { icon: Award, label: "Years", value: "55+" },
    { icon: Users, label: "Customers", value: "1M+" },
    { icon: Utensils, label: "Dishes", value: "150+" },
    { icon: MapPin, label: "Locations", value: "2" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white py-24 px-6 lg:px-12">
      <div className="container mx-auto max-w-6xl">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex items-center gap-3 justify-center mb-3">
            <div className="h-px w-12 bg-orange-700"></div>
            <p className="text-sm uppercase tracking-widest text-orange-700 font-semibold">
              Our Story
            </p>
            <div className="h-px w-12 bg-orange-700"></div>
          </div>
          <h2 className="text-4xl lg:text-5xl font-serif text-orange-700 mb-4">
            Since 1969
          </h2>
          <p className="text-base lg:text-lg text-stone-600 max-w-3xl mx-auto leading-relaxed">
            Shine Restaurant is a well-established, multi-cuisine eatery in the heart of Poonoor, Kerala, serving the community since 1969. We offer a diverse menu featuring traditional Kerala cuisine, North Indian delights, Chinese dishes, and Arabian specialties. Known for our signature Alfaham Chicken and authentic Onam Sadhya with 22+ items, we provide a casual, family-friendly dining experience with wheelchair-accessible facilities, dine-in, takeout, and home delivery services.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-4"
            >
              <stat.icon className="w-8 h-8 mx-auto mb-2 text-orange-700" />
              <p className="text-2xl font-bold text-orange-700">{stat.value}</p>
              <p className="text-xs text-stone-600">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Locations */}
        <div className="grid lg:grid-cols-2 gap-8">
          {locations.map((location, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="space-y-4"
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-xl group">
                <img
                  src={location.image}
                  alt={location.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-orange-700 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {location.badge}
                </div>
              </div>

              {/* Content */}
              <div>
                <h3 className="text-2xl font-serif text-orange-700 mb-2">
                  {location.name}
                </h3>
                <p className="text-stone-600 text-sm mb-4 leading-relaxed">
                  {location.description}
                </p>

                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-orange-700 mt-0.5 flex-shrink-0" />
                    <p className="text-stone-700">{location.address}</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-orange-700 mt-0.5 flex-shrink-0" />
                    <p className="text-stone-700">{location.hours}</p>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <a
                    href={`tel:${location.phone}`}
                    className="flex-1 text-center bg-orange-700 text-white px-4 py-2 rounded-lg hover:bg-orange-800 transition-all text-sm font-medium"
                  >
                    Call
                  </a>
                  <Link
                    to={location.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center border border-orange-700 text-orange-700 px-4 py-2 rounded-lg hover:bg-orange-700 hover:text-white transition-all text-sm font-medium"
                  >
                    Directions
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default About;