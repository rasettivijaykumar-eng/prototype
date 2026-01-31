import { useState } from 'react';
import { Phone, PhoneIncoming, MessageSquare, Search, MapPin, Building2, CheckCircle, ChevronRight, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type FlowStep = 
  | 'incoming' 
  | 'greeting' 
  | 'intent' 
  | 'search-location' 
  | 'search-specialty' 
  | 'search-nearby' 
  | 'results' 
  | 'confirmation' 
  | 'success';

export function VoiceFlowPage() {
  const [currentStep, setCurrentStep] = useState<FlowStep>('incoming');

  const steps: { id: FlowStep; label: string }[] = [
    { id: 'incoming', label: 'Incoming Call' },
    { id: 'greeting', label: 'AI Greeting' },
    { id: 'intent', label: 'Patient Intent' },
    { id: 'results', label: 'Hospital Results' },
    { id: 'confirmation', label: 'Booking' },
    { id: 'success', label: 'Success' },
  ];

  const getCurrentStepIndex = () => steps.findIndex(s => s.id === currentStep);

  const hospitals = [
    { name: 'City General Hospital', distance: '2.3 mi', specialty: 'Cardiology', available: 'Today at 3:00 PM' },
    { name: 'St. Mary Medical Center', distance: '3.1 mi', specialty: 'Cardiology', available: 'Tomorrow at 10:00 AM' },
    { name: 'Metro Health Clinic', distance: '4.5 mi', specialty: 'Cardiology', available: 'Today at 5:00 PM' },
  ];

  const renderStepContent = () => {
    switch (currentStep) {
      case 'incoming':
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="w-32 h-32 mx-auto mb-8 bg-primary/10 rounded-full flex items-center justify-center relative">
              <motion.div
                className="absolute inset-0 rounded-full bg-primary/20"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
              <PhoneIncoming className="w-16 h-16 text-primary relative z-10" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Incoming Call</h2>
            <p className="text-muted-foreground mb-2">Phone: +1 (555) 123-4567</p>
            <p className="text-sm text-muted-foreground mb-8">Patient initiating appointment request...</p>
            <div className="flex items-center justify-center gap-2 text-sm text-primary mb-8">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span>Call connecting...</span>
            </div>
            <button
              onClick={() => setCurrentStep('greeting')}
              className="px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-all inline-flex items-center gap-2"
            >
              Answer Call
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        );

      case 'greeting':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-center"
          >
            <div className="w-24 h-24 mx-auto mb-8 bg-primary/10 rounded-full flex items-center justify-center">
              <Volume2 className="w-12 h-12 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-6">AI Agent Speaking</h2>
            
            <div className="bg-card/50 border border-primary/20 rounded-xl p-8 mb-8 max-w-2xl mx-auto">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-lg text-foreground mb-4">
                    "Welcome to Hospital Booking Agent! I'm here to help you schedule an appointment. How can I assist you today?"
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="flex gap-1">
                      <motion.div
                        className="w-1 h-4 bg-primary rounded-full"
                        animate={{ scaleY: [1, 1.5, 1] }}
                        transition={{ repeat: Infinity, duration: 0.8, delay: 0 }}
                      />
                      <motion.div
                        className="w-1 h-4 bg-primary rounded-full"
                        animate={{ scaleY: [1, 1.5, 1] }}
                        transition={{ repeat: Infinity, duration: 0.8, delay: 0.1 }}
                      />
                      <motion.div
                        className="w-1 h-4 bg-primary rounded-full"
                        animate={{ scaleY: [1, 1.5, 1] }}
                        transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }}
                      />
                    </div>
                    <span>AI speaking...</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setCurrentStep('intent')}
              className="px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-all inline-flex items-center gap-2"
            >
              Patient Responds
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        );

      case 'intent':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-center"
          >
            <div className="w-24 h-24 mx-auto mb-8 bg-blue-400/10 rounded-full flex items-center justify-center">
              <Search className="w-12 h-12 text-blue-400" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Patient Request Detected</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 max-w-4xl mx-auto">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCurrentStep('results')}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all text-left"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">By Location</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  "Find me a cardiologist near downtown"
                </p>
                <span className="text-xs text-primary">Select this intent →</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCurrentStep('results')}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all text-left"
              >
                <div className="w-12 h-12 bg-blue-400/10 rounded-lg flex items-center justify-center mb-4">
                  <Building2 className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">By Specialty</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  "I need a cardiology appointment"
                </p>
                <span className="text-xs text-blue-400">Select this intent →</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCurrentStep('results')}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all text-left"
              >
                <div className="w-12 h-12 bg-purple-400/10 rounded-lg flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Nearby</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  "What hospitals are near me?"
                </p>
                <span className="text-xs text-purple-400">Select this intent →</span>
              </motion.button>
            </div>

            <p className="text-sm text-muted-foreground">Click any option to see AI-powered search results</p>
          </motion.div>
        );

      case 'results':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="text-center mb-8">
              <div className="w-24 h-24 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
                <Building2 className="w-12 h-12 text-primary" />
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Available Hospitals</h2>
              <p className="text-muted-foreground">AI found {hospitals.length} matching hospitals for cardiology</p>
            </div>

            <div className="max-w-3xl mx-auto space-y-4 mb-8">
              {hospitals.map((hospital, index) => (
                <motion.div
                  key={hospital.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground text-lg mb-2">{hospital.name}</h3>
                      <div className="flex flex-wrap gap-3 text-sm">
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          {hospital.distance}
                        </span>
                        <span className="flex items-center gap-1 text-primary">
                          <Building2 className="w-4 h-4" />
                          {hospital.specialty}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground mb-2">Next Available</p>
                      <p className="text-sm font-medium text-green-400">{hospital.available}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setCurrentStep('confirmation')}
                    className="w-full px-6 py-3 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-all"
                  >
                    Select This Hospital
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );

      case 'confirmation':
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-center"
          >
            <div className="w-24 h-24 mx-auto mb-8 bg-yellow-400/10 rounded-full flex items-center justify-center">
              <MessageSquare className="w-12 h-12 text-yellow-400" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Confirming Booking</h2>
            
            <div className="bg-card border border-primary/20 rounded-xl p-8 mb-8 max-w-2xl mx-auto">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Volume2 className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <p className="text-lg text-foreground mb-2">
                      "Great! I'll book you an appointment at City General Hospital for cardiology. The appointment is available today at 3:00 PM. Can I get your name and phone number?"
                    </p>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <div className="bg-background rounded-lg p-6 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Hospital:</span>
                      <span className="text-foreground font-medium">City General Hospital</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Department:</span>
                      <span className="text-foreground font-medium">Cardiology</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Date & Time:</span>
                      <span className="text-foreground font-medium">Today at 3:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Patient:</span>
                      <span className="text-foreground font-medium">Sarah Johnson</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setCurrentStep('success')}
              className="px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-all inline-flex items-center gap-2"
            >
              Confirm Booking
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        );

      case 'success':
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2 }}
              className="w-32 h-32 mx-auto mb-8 bg-green-400/10 rounded-full flex items-center justify-center"
            >
              <CheckCircle className="w-16 h-16 text-green-400" />
            </motion.div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Booking Confirmed!</h2>
            
            <div className="bg-card border border-green-400/20 rounded-xl p-8 mb-8 max-w-2xl mx-auto">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 bg-green-400/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Volume2 className="w-5 h-5 text-green-400" />
                </div>
                <div className="text-left">
                  <p className="text-lg text-foreground">
                    "Perfect! Your appointment is confirmed for today at 3:00 PM at City General Hospital, Cardiology Department. You'll receive a confirmation text message shortly. Is there anything else I can help you with?"
                  </p>
                </div>
              </div>

              <div className="bg-green-400/5 border border-green-400/20 rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-4">Booking Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Booking ID:</span>
                    <span className="text-primary font-medium">BK001</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Patient:</span>
                    <span className="text-foreground">Sarah Johnson</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Hospital:</span>
                    <span className="text-foreground">City General Hospital</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Department:</span>
                    <span className="text-foreground">Cardiology</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date & Time:</span>
                    <span className="text-green-400 font-medium">Today at 3:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setCurrentStep('incoming')}
                className="px-8 py-3 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-all"
              >
                Start New Call
              </button>
            </div>
          </motion.div>
        );
    }
  };

  return (
    <div className="p-8 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Voice Booking Flow</h1>
        <p className="text-muted-foreground">Visualize the AI-powered patient voice booking experience</p>
      </div>

      {/* Progress Steps */}
      <div className="mb-12 max-w-4xl mx-auto">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center flex-1 last:flex-initial">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                    index <= getCurrentStepIndex()
                      ? 'bg-primary border-primary text-primary-foreground'
                      : 'bg-card border-border text-muted-foreground'
                  }`}
                >
                  {index < getCurrentStepIndex() ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <span className="text-sm font-medium">{index + 1}</span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-2 text-center">{step.label}</p>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`h-0.5 flex-1 mx-2 transition-all ${
                    index < getCurrentStepIndex() ? 'bg-primary' : 'bg-border'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Flow Content */}
      <div className="bg-card/30 border border-border rounded-2xl p-12 max-w-6xl mx-auto">
        <AnimatePresence mode="wait">
          {renderStepContent()}
        </AnimatePresence>
      </div>
    </div>
  );
}
