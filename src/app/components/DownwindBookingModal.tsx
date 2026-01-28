import { useState } from "react";
import { X, Calendar as CalendarIcon, Clock, User, Check, Wind } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { es, ptBR, enUS } from "date-fns/locale";
import { format } from "date-fns";
import { useLanguage } from "@/contexts/LanguageContext";
import { getTranslation } from "@/translations/translations";

interface DownwindBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const availableTimeSlots = [
  { time: "08:00-10:00", period: "morning" },
  { time: "10:00-12:00", period: "morning" },
  { time: "14:00-16:00", period: "afternoon" },
  { time: "16:00-18:00", period: "afternoon" },
];

const modalTexts = {
  pt: {
    title: 'Agendar Downwind',
    steps: ['Data', 'Horário', 'Dados', 'Confirmar'],
    step1: { title: 'Selecione a Data', desc: 'Escolha o dia para seu downwind', selected: 'Data selecionada:' },
    step2: { title: 'Selecione o Horário', desc: 'A que horas você prefere o downwind?', selected: 'Horário selecionado:', morning: 'Manhã', afternoon: 'Tarde' },
    step3: {
      title: 'Seus Dados',
      desc: 'Informação necessária para a reserva',
      warning: { title: '⚠️ Importante: Flexibilidade de Horários e Datas', text1: 'Os horários e datas estão sujeitos a mudanças dependendo das condições climáticas, do vento e outras condições externas que possam afetar a segurança e qualidade do downwind.', text2: '✓ Garantimos que o downwind será realizado com as melhores condições possíveis para sua segurança e diversão.' },
      name: 'Nome Completo *', namePlaceholder: 'Seu nome completo', email: 'Email *', emailPlaceholder: 'seu@email.com', phone: 'Telefone / WhatsApp *', phonePlaceholder: '+55 88 9667-1358',
      experience: 'Nível de Experiência *', experiencePlaceholder: 'Selecione seu nível', levels: { beginner: 'Iniciante', intermediate: 'Intermediário', advanced: 'Avançado', expert: 'Especialista' },
      participants: 'Número de Participantes', person: 'pessoa', people: 'pessoas',
    },
    step4: {
      title: 'Confirme sua Reserva', desc: 'Revise os detalhes antes de confirmar', summary: 'Resumo da Reserva', date: '📅 Data', time: '⏰ Horário', participants: '👤 Participantes', level: '📊 Nível', contact: '📧 Contato', included: '✓ Incluído no Downwind',
      items: ['Guia profissional certificado IKO', 'Briefing completo antes da navegação', 'Suporte terrestre e resgate', 'Hidratação durante o percurso', 'Seguro de acidentes'],
    },
    success: { title: 'Reserva Enviada!', text: 'Sua solicitação de downwind foi enviada com sucesso. Entraremos em contato em breve para confirmar os detalhes.', confirmation: 'Enviaremos a confirmação para:' },
    buttons: { back: 'Voltar', next: 'Próximo', confirm: 'Confirmar Reserva', close: 'Fechar' },
  },
  es: {
    title: 'Agendar Downwind',
    steps: ['Fecha', 'Horario', 'Datos', 'Confirmar'],
    step1: { title: 'Selecciona la Fecha', desc: 'Elige el día para tu downwind', selected: 'Fecha seleccionada:' },
    step2: { title: 'Selecciona el Horario', desc: '¿A qué hora prefieres el downwind?', selected: 'Horario seleccionado:', morning: 'Mañana', afternoon: 'Tarde' },
    step3: {
      title: 'Tus Datos', desc: 'Información necesaria para la reserva',
      warning: { title: '⚠️ Importante: Flexibilidad de Horarios y Fechas', text1: 'Los horarios y fechas están sujetos a cambios dependiendo de las condiciones climáticas, del viento y otras condiciones externas que puedan afectar la seguridad y calidad del downwind.', text2: '✓ Garantizamos que el downwind será realizado con las mejores condiciones posibles para tu seguridad y diversión.' },
      name: 'Nombre Completo *', namePlaceholder: 'Tu nombre completo', email: 'Email *', emailPlaceholder: 'tu@email.com', phone: 'Teléfono / WhatsApp *', phonePlaceholder: '+55 88 9667-1358',
      experience: 'Nivel de Experiencia *', experiencePlaceholder: 'Selecciona tu nivel', levels: { beginner: 'Iniciante', intermediate: 'Intermedio', advanced: 'Avanzado', expert: 'Experto' },
      participants: 'Número de Participantes', person: 'persona', people: 'personas',
    },
    step4: {
      title: 'Confirma tu Reserva', desc: 'Revisa los detalles antes de confirmar', summary: 'Resumen de la Reserva', date: '📅 Fecha', time: '⏰ Horario', participants: '👤 Participantes', level: '📊 Nivel', contact: '📧 Contacto', included: '✓ Incluido en el Downwind',
      items: ['Guía profesional certificado IKO', 'Briefing completo antes del velejo', 'Soporte terrestre y rescate', 'Hidratación durante el recorrido', 'Seguro de accidentes'],
    },
    success: { title: '¡Reserva Enviada!', text: 'Tu solicitud de downwind ha sido enviada con éxito. Nos pondremos en contacto contigo pronto para confirmar los detalles.', confirmation: 'Te enviaremos la confirmación a:' },
    buttons: { back: 'Atrás', next: 'Siguiente', confirm: 'Confirmar Reserva', close: 'Cerrar' },
  },
  en: {
    title: 'Book Downwind',
    steps: ['Date', 'Time', 'Details', 'Confirm'],
    step1: { title: 'Select the Date', desc: 'Choose the day for your downwind', selected: 'Selected date:' },
    step2: { title: 'Select the Time', desc: 'What time do you prefer the downwind?', selected: 'Selected time:', morning: 'Morning', afternoon: 'Afternoon' },
    step3: {
      title: 'Your Details', desc: 'Information needed for the booking',
      warning: { title: '⚠️ Important: Schedule and Date Flexibility', text1: 'Schedules and dates are subject to change depending on weather conditions, wind and other external conditions that may affect the safety and quality of the downwind.', text2: '✓ We guarantee that the downwind will be performed under the best possible conditions for your safety and enjoyment.' },
      name: 'Full Name *', namePlaceholder: 'Your full name', email: 'Email *', emailPlaceholder: 'your@email.com', phone: 'Phone / WhatsApp *', phonePlaceholder: '+55 88 9667-1358',
      experience: 'Experience Level *', experiencePlaceholder: 'Select your level', levels: { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced', expert: 'Expert' },
      participants: 'Number of Participants', person: 'person', people: 'people',
    },
    step4: {
      title: 'Confirm your Booking', desc: 'Review the details before confirming', summary: 'Booking Summary', date: '📅 Date', time: '⏰ Time', participants: '👤 Participants', level: '📊 Level', contact: '📧 Contact', included: '✓ Included in the Downwind',
      items: ['IKO certified professional guide', 'Complete briefing before sailing', 'Land support and rescue', 'Hydration during the route', 'Accident insurance'],
    },
    success: { title: 'Booking Sent!', text: 'Your downwind request has been successfully sent. We will contact you soon to confirm the details.', confirmation: 'We will send the confirmation to:' },
    buttons: { back: 'Back', next: 'Next', confirm: 'Confirm Booking', close: 'Close' },
  },
};

export function DownwindBookingModal({ isOpen, onClose }: DownwindBookingModalProps) {
  const { language } = useLanguage();
  const t = getTranslation(language);
  const dateLocale = language === 'pt' ? ptBR : language === 'en' ? enUS : es;
  const mt = modalTexts[language];
  
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "",
    participants: "1",
  });
  const [bookingStatus, setBookingStatus] = useState<"success" | "error" | null>(null);

  if (!isOpen) return null;

  const handleClose = () => {
    setStep(1);
    setSelectedDate(undefined);
    setSelectedTimeSlot("");
    setFormData({
      name: "",
      email: "",
      phone: "",
      experience: "",
      participants: "1",
    });
    setBookingStatus(null);
    onClose();
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate booking submission
    setBookingStatus("success");
  };

  const isStepValid = () => {
    if (step === 1) return selectedDate !== undefined;
    if (step === 2) return selectedTimeSlot !== "";
    if (step === 3) return formData.name && formData.email && formData.phone && formData.experience;
    return true;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="border-b border-gray-200 p-6 flex items-center justify-between bg-gradient-to-r from-[#087167] to-[#075b54] text-white">
          <div className="flex items-center gap-3">
            <Wind className="w-8 h-8" />
            <div>
              <h2 className="text-2xl font-bold">{mt.title}</h2>
              <p className="text-sm opacity-90">VIVA KITE EXPERIENCE</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Steps */}
        {bookingStatus === null && (
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between max-w-2xl mx-auto">
              {[
                { number: 1, label: mt.steps[0], icon: CalendarIcon },
                { number: 2, label: mt.steps[1], icon: Clock },
                { number: 3, label: mt.steps[2], icon: User },
                { number: 4, label: mt.steps[3], icon: Check },
              ].map((item, index) => (
                <div key={item.number} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                        step >= item.number
                          ? "bg-[#087167] text-white scale-110"
                          : "bg-gray-200 text-gray-400"
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`hidden sm:inline text-xs mt-2 font-medium ${
                        step >= item.number ? "text-[#087167]" : "text-gray-400"
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                  {index < 3 && (
                    <div
                      className={`h-1 flex-1 mx-2 rounded transition-all ${
                        step > item.number ? "bg-[#087167]" : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Step 1: Date Selection */}
          {step === 1 && bookingStatus === null && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <CalendarIcon className="w-12 h-12 mx-auto mb-3 text-[#087167]" />
                <h3 className="text-2xl font-bold mb-2">{mt.step1.title}</h3>
                <p className="text-gray-600">{mt.step1.desc}</p>
              </div>

              <div className="max-w-md mx-auto">
                <DayPicker
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  locale={dateLocale}
                  disabled={{ before: new Date() }}
                  className="border-2 border-[#087167]/20 rounded-xl p-4"
                  modifiersClassNames={{
                    selected: "bg-[#087167] text-white hover:bg-[#075b54]",
                    today: "font-bold text-[#E68B67]",
                  }}
                />

                {selectedDate && (
                  <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4 text-green-800">
                    <Check className="w-5 h-5 inline mr-2" />
                    <strong>{mt.step1.selected}</strong>{" "}
                    {format(selectedDate, "dd 'de' MMMM, yyyy", { locale: dateLocale })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 2: Time Slot Selection */}
          {step === 2 && bookingStatus === null && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <Clock className="w-12 h-12 mx-auto mb-3 text-[#087167]" />
                <h3 className="text-2xl font-bold mb-2">{mt.step2.title}</h3>
                <p className="text-gray-600">{mt.step2.desc}</p>
              </div>

              <div className="max-w-xl mx-auto">
                <div className="grid grid-cols-2 gap-4">
                  {availableTimeSlots.map((slot) => (
                    <button
                      key={slot.time}
                      onClick={() => setSelectedTimeSlot(slot.time)}
                      className={`p-6 rounded-xl border-2 transition-all font-medium ${
                        selectedTimeSlot === slot.time
                          ? "border-[#087167] bg-[#087167] text-white shadow-lg scale-105"
                          : "border-gray-200 hover:border-[#087167]/50 bg-white hover:shadow-md"
                      }`}
                    >
                      <div className="flex flex-col items-center justify-center gap-2">
                        <Clock className="w-6 h-6" />
                        <span className="text-lg">{slot.time}</span>
                        <span className="text-xs opacity-75">
                          {slot.period === "morning" ? mt.step2.morning : mt.step2.afternoon}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                {selectedTimeSlot && (
                  <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4 text-green-800">
                    <Check className="w-5 h-5 inline mr-2" />
                    <strong>{mt.step2.selected}</strong> {selectedTimeSlot}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Personal Information */}
          {step === 3 && bookingStatus === null && (
            <div className="space-y-6">
              {/* Important Notice about Schedule Flexibility */}
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-300 rounded-xl p-5 mb-6">
                <div className="flex items-start gap-3">
                  <div className="bg-amber-400 rounded-full p-2 shrink-0">
                    <CalendarIcon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-amber-900 mb-2 text-lg">
                      {mt.step3.warning.title}
                    </h4>
                    <p className="text-amber-800 text-sm leading-relaxed mb-2">
                      {mt.step3.warning.text1}
                    </p>
                    <p className="text-amber-800 text-sm leading-relaxed font-semibold">
                      {mt.step3.warning.text2}
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-center mb-8">
                <User className="w-12 h-12 mx-auto mb-3 text-[#087167]" />
                <h3 className="text-2xl font-bold mb-2">{mt.step3.title}</h3>
                <p className="text-gray-600">{mt.step3.desc}</p>
              </div>

              <form className="space-y-5 max-w-2xl mx-auto">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    {mt.step3.name}
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-white border-2 border-gray-200 focus:border-[#087167] focus:ring-2 focus:ring-[#087167]/20 outline-none transition-all"
                    placeholder={mt.step3.namePlaceholder}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      {mt.step3.email}
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white border-2 border-gray-200 focus:border-[#087167] focus:ring-2 focus:ring-[#087167]/20 outline-none transition-all"
                      placeholder={mt.step3.emailPlaceholder}
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      {mt.step3.phone}
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white border-2 border-gray-200 focus:border-[#087167] focus:ring-2 focus:ring-[#087167]/20 outline-none transition-all"
                      placeholder={mt.step3.phonePlaceholder}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-2">
                      {mt.step3.experience}
                    </label>
                    <select
                      id="experience"
                      required
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white border-2 border-gray-200 focus:border-[#087167] focus:ring-2 focus:ring-[#087167]/20 outline-none transition-all"
                    >
                      <option value="">{mt.step3.experiencePlaceholder}</option>
                      <option value="beginner">{mt.step3.levels.beginner}</option>
                      <option value="intermediate">{mt.step3.levels.intermediate}</option>
                      <option value="advanced">{mt.step3.levels.advanced}</option>
                      <option value="expert">{mt.step3.levels.expert}</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="participants" className="block text-sm font-medium text-gray-700 mb-2">
                      {mt.step3.participants}
                    </label>
                    <select
                      id="participants"
                      value={formData.participants}
                      onChange={(e) => setFormData({ ...formData, participants: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-white border-2 border-gray-200 focus:border-[#087167] focus:ring-2 focus:ring-[#087167]/20 outline-none transition-all"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? mt.step3.person : mt.step3.people}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {step === 4 && bookingStatus === null && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <Check className="w-12 h-12 mx-auto mb-3 text-[#087167]" />
                <h3 className="text-2xl font-bold mb-2">{mt.step4.title}</h3>
                <p className="text-gray-600">{mt.step4.desc}</p>
              </div>

              <div className="max-w-2xl mx-auto space-y-6">
                {/* Booking Summary */}
                <div className="bg-[#FAF5E0] rounded-2xl p-6 space-y-4">
                  <h4 className="font-bold text-xl text-[#087167] mb-4">{mt.step4.summary}</h4>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-white rounded-xl p-4">
                      <p className="text-sm text-gray-600 mb-1">{mt.step4.date}</p>
                      <p className="font-bold">
                        {selectedDate && format(selectedDate, "dd 'de' MMMM, yyyy", { locale: dateLocale })}
                      </p>
                    </div>

                    <div className="bg-white rounded-xl p-4">
                      <p className="text-sm text-gray-600 mb-1">{mt.step4.time}</p>
                      <p className="font-bold">{selectedTimeSlot}</p>
                    </div>

                    <div className="bg-white rounded-xl p-4">
                      <p className="text-sm text-gray-600 mb-1">{mt.step4.participants}</p>
                      <p className="font-bold">{formData.participants} {formData.participants === "1" ? mt.step3.person : mt.step3.people}</p>
                    </div>

                    <div className="bg-white rounded-xl p-4">
                      <p className="text-sm text-gray-600 mb-1">{mt.step4.level}</p>
                      <p className="font-bold capitalize">{formData.experience}</p>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-4 border-2 border-[#087167]">
                    <p className="text-sm text-gray-600 mb-1">{mt.step4.contact}</p>
                    <p className="font-bold">{formData.name}</p>
                    <p className="text-sm text-gray-600">{formData.email}</p>
                    <p className="text-sm text-gray-600">{formData.phone}</p>
                  </div>
                </div>

                {/* What's Included */}
                <div className="bg-white border-2 border-[#087167]/20 rounded-2xl p-6">
                  <h4 className="font-bold text-lg text-[#087167] mb-4">{mt.step4.included}</h4>
                  <ul className="space-y-2">
                    {mt.step4.items.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-[#087167] text-lg">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Success State */}
          {bookingStatus === "success" && (
            <div className="text-center py-12">
              <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-12 h-12 text-green-600" />
              </div>
              <h3 className="text-3xl font-bold mb-4 text-green-600">{mt.success.title}</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                {mt.success.text}
              </p>
              <div className="bg-[#FAF5E0] rounded-2xl p-6 max-w-md mx-auto mb-6">
                <p className="text-sm text-gray-600 mb-2">{mt.success.confirmation}</p>
                <p className="font-bold text-lg">{formData.email}</p>
                <p className="font-bold">{formData.phone}</p>
              </div>
              <button
                onClick={handleClose}
                className="bg-[#087167] text-white px-8 py-3 rounded-full hover:bg-[#075b54] transition-colors font-bold"
              >
                {mt.buttons.close}
              </button>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        {bookingStatus === null && (
          <div className="border-t border-gray-200 p-6 flex items-center justify-between bg-gray-50">
            <button
              onClick={handleBack}
              disabled={step === 1}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                step === 1
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-white text-[#087167] border-2 border-[#087167] hover:bg-[#087167] hover:text-white"
              }`}
            >
              {mt.buttons.back}
            </button>

            {step < 4 ? (
              <button
                onClick={handleNext}
                disabled={!isStepValid()}
                className={`px-8 py-3 rounded-full font-bold transition-all ${
                  isStepValid()
                    ? "bg-[#087167] text-white hover:bg-[#075b54] shadow-lg hover:shadow-xl"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                {mt.buttons.next}
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!isStepValid()}
                className={`px-8 py-3 rounded-full font-bold transition-all ${
                  isStepValid()
                    ? "bg-[#E68B67] text-white hover:bg-[#d67a56] shadow-lg hover:shadow-xl"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                {mt.buttons.confirm}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}