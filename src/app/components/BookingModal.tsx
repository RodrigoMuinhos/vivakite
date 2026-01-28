import { useState } from "react";
import { X, Check, Calendar as CalendarIcon, Clock, User, Package, ChevronRight, ChevronLeft } from "lucide-react";
import { format, addDays, isBefore, startOfDay, eachDayOfInterval, differenceInDays } from "date-fns";
import { es, ptBR, enUS } from "date-fns/locale";
import { DayPicker, DateRange } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { useLanguage } from "@/contexts/LanguageContext";
import { getTranslation } from "@/translations/translations";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPackage?: "beginner" | "intermediate" | "advanced";
}

export function BookingModal({ isOpen, onClose, initialPackage }: BookingModalProps) {
  const { language } = useLanguage();
  const t = getTranslation(language);
  const dateLocale = language === 'pt' ? ptBR : language === 'en' ? enUS : es;
  
  const [step, setStep] = useState(1);
  const [selectedPackage, setSelectedPackage] = useState<string>(initialPackage || "intermediate");
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "",
    notes: ""
  });
  const [bookingStatus, setBookingStatus] = useState<"pending" | "confirmed" | null>(null);

  if (!isOpen) return null;

  // Get package data from translations
  const packages = {
    beginner: t.classes.packages.beginner,
    intermediate: t.classes.packages.intermediate,
    advanced: t.classes.packages.advanced,
  };

  const currentPackage = packages[selectedPackage as keyof typeof packages];
  const hoursNum = parseInt(currentPackage.hours.split(' ')[0]);
  const requiredDays = Math.ceil(hoursNum / 2); // 2 hours per session

  const availableTimeSlots = [
    { time: "08:00 - 10:00", period: "morning" },
    { time: "10:00 - 12:00", period: "morning" },
    { time: "14:00 - 16:00", period: "afternoon" },
    { time: "16:00 - 18:00", period: "afternoon" }
  ];

  const handleDateRangeSelect = (range: DateRange | undefined) => {
    if (range?.from && !range?.to) {
      const endDate = addDays(range.from, requiredDays - 1);
      const fullRange = { from: range.from, to: endDate };
      setDateRange(fullRange);
      const daysInRange = eachDayOfInterval({ start: range.from, end: endDate });
      setSelectedDates(daysInRange);
    } else if (range?.from && range?.to) {
      setDateRange(range);
      const daysInRange = eachDayOfInterval({ start: range.from, end: range.to });
      setSelectedDates(daysInRange);
    } else {
      setDateRange(undefined);
      setSelectedDates([]);
    }
  };

  const handleNextStep = () => {
    if (step === 1 && selectedPackage) {
      setStep(2);
    } else if (step === 2 && selectedDates.length === requiredDays) {
      setStep(3);
    } else if (step === 3 && selectedTimeSlot) {
      setStep(4);
    } else if (step === 4 && formData.name && formData.email && formData.phone) {
      setStep(5);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    setBookingStatus("pending");
    setTimeout(() => {
      setBookingStatus("confirmed");
    }, 2000);
  };

  const handleReset = () => {
    setStep(1);
    setDateRange(undefined);
    setSelectedDates([]);
    setSelectedTimeSlot("");
    setFormData({ name: "", email: "", phone: "", experience: "", notes: "" });
    setBookingStatus(null);
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  const today = startOfDay(new Date());
  const disabledDays = { before: today };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-[#087167] to-[#075b54] text-white p-4 sm:p-6 rounded-t-2xl flex justify-between items-center z-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-1">{t.booking.title}</h2>
            <p className="text-white/80">{t.booking.subtitle} - Viva Kite Experience</p>
          </div>
          <button
            onClick={handleClose}
            className="text-white hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Progress Bar */}
        {bookingStatus === null && (
          <div className="px-6 pt-6">
            <div className="flex items-center justify-between mb-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <div key={s} className="flex items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                      step >= s ? "bg-[#087167] text-white" : "bg-gray-200 text-gray-400"
                    }`}
                  >
                    {step > s ? <Check className="w-5 h-5" /> : s}
                  </div>
                  {s < 5 && (
                    <div className={`flex-1 h-1 mx-2 transition-all ${step > s ? "bg-[#087167]" : "bg-gray-200"}`} />
                  )}
                </div>
              ))}
            </div>
            <div className="hidden sm:flex justify-between text-xs text-gray-600 mt-2">
              {t.booking.steps.map((stepLabel, idx) => (
                <span key={idx}>{stepLabel}</span>
              ))}
            </div>
            <div className="sm:hidden text-center text-xs text-gray-600 mt-2">
              {t.booking.steps[step - 1]}
            </div>
          </div>
        )}

        {/* Content */}
        <div className="p-6">
          {/* Step 1: Package Selection */}
          {step === 1 && bookingStatus === null && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <Package className="w-12 h-12 mx-auto mb-3 text-[#087167]" />
                <h3 className="text-xl sm:text-2xl font-bold mb-2">{t.booking.selectPackage}</h3>
                <p className="text-gray-600">{t.booking.selectPackageDesc}</p>
              </div>

              <div className="grid gap-4">
                {Object.entries(packages).map(([key, pkg]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedPackage(key)}
                    className={`p-6 rounded-xl border-2 transition-all text-left ${
                      selectedPackage === key
                        ? "border-[#087167] bg-[#087167]/5 shadow-lg"
                        : "border-gray-200 hover:border-[#087167]/50"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="text-xl font-bold mb-1">{pkg.name}</h4>
                        <p className="text-gray-600 text-sm">{pkg.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-[#087167]">{pkg.price}</div>
                        <div className="text-sm text-gray-500">{pkg.hours}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {pkg.includes.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <Check className="w-4 h-4 text-green-500 shrink-0" />
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Date Selection */}
          {step === 2 && bookingStatus === null && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <CalendarIcon className="w-12 h-12 mx-auto mb-3 text-[#087167]" />
                <h3 className="text-xl sm:text-2xl font-bold mb-2">{t.booking.selectDates}</h3>
                <p className="text-gray-600">
                  {t.booking.selectDatesDesc} {requiredDays} {t.booking.days} ({currentPackage.hours})
                </p>
                {dateRange?.from && dateRange?.to && selectedDates.length !== requiredDays && (
                  <div className="mt-3 inline-block bg-red-100 text-red-600 px-4 py-2 rounded-full font-semibold text-sm">
                    {t.booking.periodMust} {requiredDays} {t.booking.days}. {t.booking.currently}: {dateRange?.from && dateRange?.to ? differenceInDays(dateRange.to, dateRange.from) + 1 : 0} {t.booking.days}
                  </div>
                )}
                {selectedDates.length === requiredDays && (
                  <div className="mt-3 inline-block bg-[#E68B67]/10 text-[#E68B67] px-4 py-2 rounded-full font-semibold">
                    ✓ {requiredDays} {t.booking.daysSelectedCorrectly}
                  </div>
                )}
              </div>

              <div className="flex justify-center">
                <DayPicker
                  mode="range"
                  selected={dateRange}
                  onSelect={handleDateRangeSelect}
                  disabled={disabledDays}
                  locale={dateLocale}
                  className="border rounded-xl p-4 shadow-sm"
                />
              </div>

              {selectedDates.length > 0 && (
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-bold">{t.booking.selectedDates}:</h4>
                    <button
                      onClick={() => { setDateRange(undefined); setSelectedDates([]); }}
                      className="text-xs text-red-600 hover:text-red-700 font-semibold flex items-center gap-1"
                    >
                      <X className="w-3 h-3" />
                      {language === 'en' ? 'Clear all' : language === 'pt' ? 'Limpar tudo' : 'Limpiar todo'}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedDates.map((date, idx) => (
                      <div key={idx} className="bg-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg border-2 border-[#087167]/20 font-medium text-xs sm:text-sm">
                        {format(date, "dd 'de' MMMM, yyyy", { locale: dateLocale })}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Time Slot Selection */}
          {step === 3 && bookingStatus === null && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <Clock className="w-12 h-12 mx-auto mb-3 text-[#087167]" />
                <h3 className="text-xl sm:text-2xl font-bold mb-2">{t.booking.selectTimeSlots}</h3>
                <p className="text-gray-600">{t.booking.selectTimeSlotsDesc}</p>
              </div>

              <div className="max-w-xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {availableTimeSlots.map((slot) => (
                    <button
                      key={slot.time}
                      onClick={() => setSelectedTimeSlot(slot.time)}
                      className={`p-4 sm:p-6 rounded-xl border-2 transition-all font-medium ${
                        selectedTimeSlot === slot.time
                          ? "border-[#087167] bg-[#087167] text-white shadow-lg scale-105"
                          : "border-gray-200 hover:border-[#087167]/50 bg-white hover:shadow-md"
                      }`}
                    >
                      <div className="flex flex-col items-center justify-center gap-2">
                        <Clock className="w-6 h-6" />
                        <span className="text-base sm:text-lg">{slot.time}</span>
                        <span className="text-xs opacity-75">
                          {slot.period === "morning" ? t.booking.morning : t.booking.afternoon}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                {selectedTimeSlot && (
                  <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4 text-green-800">
                    <Check className="w-5 h-5 inline mr-2" />
                    <strong>{t.booking.selectedTimeSlot}:</strong> {selectedTimeSlot} {t.booking.forAllDays}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 4: Personal Information */}
          {step === 4 && bookingStatus === null && (
            <div className="space-y-6">
              {/* Important Notice */}
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-300 rounded-xl p-5 mb-6">
                <div className="flex items-start gap-3">
                  <div className="bg-amber-400 rounded-full p-2 shrink-0">
                    <CalendarIcon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-amber-900 mb-2 text-lg">⚠️ {t.booking.important}</h4>
                    <p className="text-amber-800 text-sm leading-relaxed mb-2">
                      {t.booking.importantMessage}
                    </p>
                    <p className="text-amber-800 text-sm leading-relaxed font-semibold">
                      ✓ {t.booking.guarantee} {currentPackage.hours} {t.booking.guaranteeMessage}
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-center mb-8">
                <User className="w-12 h-12 mx-auto mb-3 text-[#087167]" />
                <h3 className="text-xl sm:text-2xl font-bold mb-2">{t.booking.yourInfo}</h3>
                <p className="text-gray-600">{t.booking.yourInfoDesc}</p>
              </div>

              <form className="space-y-5">
                <div>
                  <label className="block font-semibold mb-2">{t.booking.form.name}</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#087167] focus:ring-2 focus:ring-[#087167]/20 outline-none transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">{t.booking.form.email}</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#087167] focus:ring-2 focus:ring-[#087167]/20 outline-none transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">{t.booking.form.phone}</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#087167] focus:ring-2 focus:ring-[#087167]/20 outline-none transition-all"
                    placeholder="+55 88 9667-1358"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">{t.booking.form.experience}</label>
                  <select
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#087167] focus:ring-2 focus:ring-[#087167]/20 outline-none transition-all"
                  >
                    <option value="">{t.booking.selectLevel}</option>
                    <option value="beginner">{t.booking.form.levels.beginner}</option>
                    <option value="intermediate">{t.booking.form.levels.intermediate}</option>
                    <option value="advanced">{t.booking.form.levels.advanced}</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-2">{t.booking.form.notes}</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#087167] focus:ring-2 focus:ring-[#087167]/20 outline-none transition-all resize-none"
                    rows={3}
                  />
                </div>
              </form>
            </div>
          )}

          {/* Step 5: Confirmation Summary */}
          {step === 5 && bookingStatus === null && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <Check className="w-12 h-12 mx-auto mb-3 text-[#087167]" />
                <h3 className="text-xl sm:text-2xl font-bold mb-2">{t.booking.confirmation}</h3>
                <p className="text-gray-600">{t.booking.confirmationDesc}</p>
              </div>

              <div className="bg-gradient-to-br from-[#087167] to-[#075b54] text-white rounded-xl p-6 mb-6">
                <h4 className="text-2xl font-bold mb-4">{currentPackage.name}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="opacity-80">{t.booking.requiredHours}</div>
                    <div className="font-bold text-lg">{currentPackage.hours}</div>
                  </div>
                  <div>
                    <div className="opacity-80">{t.booking.summary.total}</div>
                    <div className="font-bold text-lg">{currentPackage.price}</div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-50 rounded-xl p-5">
                  <h5 className="font-bold mb-3 flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5 text-[#087167]" />
                    {t.booking.summary.dates} & {t.booking.summary.timeSlots}
                  </h5>
                  <div className="space-y-2">
                    {selectedDates.sort((a, b) => a.getTime() - b.getTime()).map((date, idx) => (
                      <div key={idx} className="flex justify-between items-center text-sm bg-white px-4 py-2 rounded-lg">
                        <span className="font-medium">
                          {format(date, "EEEE, dd 'de' MMMM", { locale: dateLocale })}
                        </span>
                        <span className="text-[#087167] font-bold">{selectedTimeSlot}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-5">
                  <h5 className="font-bold mb-3 flex items-center gap-2">
                    <User className="w-5 h-5 text-[#087167]" />
                    {t.booking.yourInfo}
                  </h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">{t.booking.summary.name}:</span>
                      <span className="font-medium">{formData.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">{t.booking.summary.email}:</span>
                      <span className="font-medium">{formData.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">{t.booking.summary.phone}:</span>
                      <span className="font-medium">{formData.phone}</span>
                    </div>
                    {formData.experience && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">{t.booking.summary.experience}:</span>
                        <span className="font-medium capitalize">{formData.experience}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
                <strong>{t.booking.important}:</strong> {t.booking.importantMessage}
              </div>
            </div>
          )}

          {/* Booking Status */}
          {bookingStatus === "pending" && (
            <div className="text-center py-12">
              <div className="w-16 h-16 border-4 border-[#087167] border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
              <h3 className="text-2xl font-bold mb-2">{t.booking.processing}</h3>
            </div>
          )}

          {bookingStatus === "confirmed" && (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-3xl font-bold mb-3 text-green-600">{t.booking.bookingReceived}</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">{t.booking.bookingReceivedMessage}</p>
              <div className="bg-[#FAF5E0] rounded-xl p-6 max-w-md mx-auto mb-6">
                <h4 className="font-bold mb-3">{t.booking.bookingNumber}</h4>
                <div className="text-3xl font-bold text-[#087167] mb-4">
                  VK-{Math.floor(Math.random() * 10000).toString().padStart(4, '0')}
                </div>
              </div>
              <button
                onClick={handleClose}
                className="bg-[#087167] text-white px-8 py-3 rounded-full hover:bg-[#075b54] transition-colors font-bold"
              >
                {t.booking.buttons.close}
              </button>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        {bookingStatus === null && (
          <div className="sticky bottom-0 bg-white border-t p-6 rounded-b-2xl flex justify-between items-center">
            <button
              onClick={handlePrevStep}
              disabled={step === 1}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-colors ${
                step === 1
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              {t.booking.buttons.back}
            </button>

            <div className="text-sm text-gray-500">
              {language === 'en' ? 'Step' : language === 'pt' ? 'Passo' : 'Paso'} {step} {language === 'en' ? 'of' : language === 'pt' ? 'de' : 'de'} 5
            </div>

            {step < 5 ? (
              <button
                onClick={handleNextStep}
                disabled={
                  (step === 1 && !selectedPackage) ||
                  (step === 2 && selectedDates.length !== requiredDays) ||
                  (step === 3 && !selectedTimeSlot) ||
                  (step === 4 && (!formData.name || !formData.email || !formData.phone))
                }
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-colors ${
                  (step === 1 && !selectedPackage) ||
                  (step === 2 && selectedDates.length !== requiredDays) ||
                  (step === 3 && !selectedTimeSlot) ||
                  (step === 4 && (!formData.name || !formData.email || !formData.phone))
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-[#087167] text-white hover:bg-[#075b54]"
                }`}
              >
                {t.booking.buttons.next}
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 bg-[#E68B67] text-white px-8 py-3 rounded-full hover:bg-[#d67a56] transition-colors font-bold"
              >
                <Check className="w-5 h-5" />
                {t.booking.buttons.confirm}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
