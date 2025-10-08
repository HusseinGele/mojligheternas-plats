import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Menu, X, Heart, Users, Target, Calendar, Mail, Phone, MapPin, ChevronRight, Star, Globe, Award } from 'lucide-react'
import { motion } from 'framer-motion'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const programs = [
    {
      title: "Ledarskapsutbildning",
      description: "Vi utbildar unga i självledarskap och ledarskap för att stärka deras framtidsmöjligheter.",
      icon: <Target className="w-6 h-6" />,
      color: "bg-yellow-500"
    },
    {
      title: "Dreamacademy",
      description: "Projekt i grundskolor, fritidsgårdar och gymnasier med stöd från Postkodstiftelsen.",
      icon: <Star className="w-6 h-6" />,
      color: "bg-teal-500"
    },
    {
      title: "Summercamp",
      description: "Ett sommarprojekt där vi kombinerar aktiviteter, utbildning och gemenskap.",
      icon: <Users className="w-6 h-6" />,
      color: "bg-orange-500"
    },
    {
      title: "Kvällsöppet",
      description: "Tisdag till torsdag kl. 14–22 för alla unga som vill komma förbi.",
      icon: <Calendar className="w-6 h-6" />,
      color: "bg-green-500"
    }
  ]

  const testimonials = [
    {
      text: "Möjligheternas Plats har gett mig verktyg att tro på mig själv och mina drömmar. Här känner jag mig trygg och välkommen.",
      name: "Sara, 17 år",
      program: "Ledarskapsutbildning"
    },
    {
      text: "Genom Dreamacademy har jag lärt mig att våga tänka stort och att mina idéer faktiskt kan bli verklighet.",
      name: "Ahmed, 19 år",
      program: "Dreamacademy"
    },
    {
      text: "Det bästa med Möjligheternas Plats är gemenskapen. Vi stöttar varandra och växer tillsammans.",
      name: "Emma, 16 år",
      program: "Summercamp"
    }
  ]

  const partners = [
    { name: "Postkodstiftelsen", type: "Finansiär" },
    { name: "Stockholms Kommun", type: "Samarbetspartner" },
    { name: "Erasmus+", type: "EU-projekt" },
    { name: "Future Narrativ", type: "Internationellt projekt" }
  ]

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm z-50 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-yellow-400">Möjligheternas Plats</h1>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <a href="#hem" className="hover:text-yellow-400 transition-colors">Hem</a>
                <a href="#om-oss" className="hover:text-yellow-400 transition-colors">Om oss</a>
                <a href="#program" className="hover:text-yellow-400 transition-colors">Program</a>
                <a href="#nyheter" className="hover:text-yellow-400 transition-colors">Nyheter</a>
                <a href="#kontakt" className="hover:text-yellow-400 transition-colors">Kontakt</a>
                <Button className="bg-yellow-500 hover:bg-yellow-600 text-slate-900">
                  Engagera dig
                </Button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-300 hover:text-white"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-slate-800">
              <a href="#hem" className="block px-3 py-2 hover:text-yellow-400">Hem</a>
              <a href="#om-oss" className="block px-3 py-2 hover:text-yellow-400">Om oss</a>
              <a href="#program" className="block px-3 py-2 hover:text-yellow-400">Program</a>
              <a href="#nyheter" className="block px-3 py-2 hover:text-yellow-400">Nyheter</a>
              <a href="#kontakt" className="block px-3 py-2 hover:text-yellow-400">Kontakt</a>
              <Button className="mx-3 mt-2 bg-yellow-500 hover:bg-yellow-600 text-slate-900">
                Engagera dig
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hem" className="pt-16 min-h-screen flex items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-screen sm:h-[80vh] md:h-[100vh] bg-cover bg-center opacity-30"
            style={{
              backgroundImage: `url("/imge/heroImge.jpeg")`
            }}
          ></div>
        </div>
          
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              Skapar <span className="text-yellow-400">trygga rum</span><br />
              där unga kan <span className="text-teal-400">växa</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto"
            >
              Möjligheternas Plats är en förening som bygger broar mellan unga, skolor,
              fritidsgårdar och samhället. Vi vänder oss till ungdomar mellan 8–25 år
              och arbetar både lokalt och internationellt.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 text-lg px-8 py-3">
                Upptäck våra program
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-teal-400 text-teal-400 hover:bg-teal-400 hover:text-slate-900 text-lg px-8 py-3">
                Läs mer om oss
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Om oss Section */}
      <section id="om-oss" className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Vår <span className="text-yellow-400">Vision</span></h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Vi tror på varje ungs potential och arbetar för att skapa möjligheter där alla kan hitta sin väg i livet.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-slate-700 border-slate-600 text-white">
              <CardHeader>
                <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6 text-slate-900" />
                </div>
                <CardTitle>Trygghet</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">
                  Vi skapar trygga miljöer där unga kan vara sig själva och våga växa.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-700 border-slate-600 text-white">
              <CardHeader>
                <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <CardTitle>Gemenskap</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">
                  Tillsammans är vi starkare. Vi bygger nätverk och varaktiga relationer.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-700 border-slate-600 text-white">
              <CardHeader>
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <CardTitle>Utveckling</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">
                  Vi ger verktyg och stöd för personlig utveckling och framtidstro.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Program Section */}
      <section id="program" className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Våra <span className="text-teal-400">Program</span></h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Vi erbjuder olika program och aktiviteter som stöttar unga i deras utveckling och framtidsplaner.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-slate-800 border-slate-700 text-white hover:bg-slate-750 transition-colors h-full">
                  <CardHeader>
                    <div className={`w-12 h-12 ${program.color} rounded-lg flex items-center justify-center mb-4`}>
                      {program.icon}
                    </div>
                    <CardTitle className="text-lg">{program.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 text-sm">{program.description}</p>
                    <Button variant="ghost" className="mt-4 text-yellow-400 hover:text-yellow-300 p-0">
                      Läs mer <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Vad våra <span className="text-yellow-400">ungdomar</span> säger</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-slate-700 border-slate-600 text-white h-full">
                  <CardContent className="pt-6">
                    <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                    <div className="flex items-center">
                      <div>
                        <p className="font-semibold text-yellow-400">{testimonial.name}</p>
                        <p className="text-sm text-gray-400">{testimonial.program}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Våra <span className="text-teal-400">Partners</span></h2>
            <p className="text-xl text-gray-300">
              Vi samarbetar med starka partners för att maximera vår påverkan.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partners.map((partner, index) => (
              <Card key={index} className="bg-slate-800 border-slate-700 text-white text-center">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-teal-400 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Award className="w-6 h-6 text-slate-900" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{partner.name}</h3>
                  <Badge variant="secondary" className="bg-slate-600 text-gray-300">
                    {partner.type}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontakt" className="py-20 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Kom i <span className="text-yellow-400">Kontakt</span></h2>
            <p className="text-xl text-gray-300">
              Vill du veta mer eller engagera dig? Hör av dig till oss!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6">Kontaktinformation</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-yellow-400 mr-3" />
                  <span>info@mojligheternasplats.se</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-yellow-400 mr-3" />
                  <span>08-123 456 78</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-yellow-400 mr-3" />
                  <span>Stockholm, Sverige</span>
                </div>
                <div className="flex items-center">
                  <Globe className="w-5 h-5 text-yellow-400 mr-3" />
                  <span>Internationella projekt via Erasmus+</span>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="text-lg font-semibold mb-4">Öppettider Kvällsöppet</h4>
                <p className="text-gray-300">Tisdag - Torsdag: 14:00 - 22:00</p>
              </div>
            </div>

            <Card className="bg-slate-700 border-slate-600">
              <CardHeader>
                <CardTitle className="text-white">Skicka ett meddelande</CardTitle>
                <CardDescription className="text-gray-300">
                  Vi svarar så snart vi kan!
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Namn</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 bg-slate-600 border border-slate-500 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    placeholder="Ditt namn"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">E-post</label>
                  <input
                    type="email"
                    className="w-full px-3 py-2 bg-slate-600 border border-slate-500 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    placeholder="din@email.se"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Meddelande</label>
                  <textarea
                    rows={4}
                    className="w-full px-3 py-2 bg-slate-600 border border-slate-500 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    placeholder="Skriv ditt meddelande här..."
                  ></textarea>
                </div>
                <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-slate-900">
                  Skicka meddelande
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold text-yellow-400 mb-4">Möjligheternas Plats</h3>
              <p className="text-gray-300 text-sm">
                Skapar trygga rum där unga kan växa, utvecklas och hitta sin väg i livet.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Program</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-yellow-400">Ledarskapsutbildning</a></li>
                <li><a href="#" className="hover:text-yellow-400">Dreamacademy</a></li>
                <li><a href="#" className="hover:text-yellow-400">Summercamp</a></li>
                <li><a href="#" className="hover:text-yellow-400">Kvällsöppet</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Om oss</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-yellow-400">Vår vision</a></li>
                <li><a href="#" className="hover:text-yellow-400">Vårt team</a></li>
                <li><a href="#" className="hover:text-yellow-400">Partners</a></li>
                <li><a href="#" className="hover:text-yellow-400">Nyheter</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Kontakt</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>info@mojligheternasplats.se</li>
                <li>08-123 456 78</li>
                <li>Stockholm, Sverige</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Möjligheternas Plats. Alla rättigheter förbehållna.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
