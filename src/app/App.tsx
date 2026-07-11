import { useState } from "react";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ConceptSection } from "./components/ConceptSection";
import { HomesSection } from "./components/HomesSection";
import { PropertiesSection } from "./components/PropertiesSection";
import { MembershipSection } from "./components/MembershipSection";
import { LocationsSection } from "./components/LocationsSection";
import { PropertyDetails } from "./components/PropertyDetails";
import { IncomeCalculator } from "./components/IncomeCalculator";
import { OwnerDashboard } from "./components/OwnerDashboard";
import { AuthDialog } from "./components/AuthDialog";
import { UserDashboard } from "./components/UserDashboard";
import { PropertyBooking } from "./components/PropertyBooking";
import { AIConsultation } from "./components/AIConsultation";
import { PropertyManagement } from "./components/PropertyManagement";
import { FAQPage } from "./components/FAQPage";
import { ContactPage } from "./components/ContactPage";
import { Footer } from "./components/Footer";
import { Toaster } from "./components/ui/sonner";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  userType: 'owner' | 'member';
  ownedProperty?: {
    code: string;
    title: string;
    type: string;
    location: string;
    monthlyRental: number;
  };
  membershipTier?: 'basic' | 'premium' | 'elite';
  currentResidence?: {
    propertyCode: string;
    title: string;
    location: string;
    checkIn: string;
    checkOut: string;
  };
}

export default function App() {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [showPropertyDetails, setShowPropertyDetails] = useState(false);
  const [showIncomeCalculator, setShowIncomeCalculator] = useState(false);
  const [showAuthDialog, setShowAuthDialog] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [currentView, setCurrentView] = useState<'landing' | 'dashboard' | 'booking' | 'calculator' | 'ai-consultation' | 'property-management' | 'faq' | 'contact'>('landing');

  const handlePropertyClick = (property: any) => {
    setSelectedProperty(property);
    setShowPropertyDetails(true);
  };

  const handleClosePropertyDetails = () => {
    setShowPropertyDetails(false);
    setSelectedProperty(null);
  };

  const handleShowIncomeCalculator = () => {
    setShowIncomeCalculator(true);
    setCurrentView('calculator');
  };

  const handleHideIncomeCalculator = () => {
    setShowIncomeCalculator(false);
    setCurrentView(currentUser ? 'dashboard' : 'landing');
  };

  const handleLogin = (user: UserProfile) => {
    setCurrentUser(user);
    setCurrentView('dashboard');
    setShowAuthDialog(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('landing');
  };

  const handleShowBooking = () => {
    setCurrentView('booking');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
  };

  const handleSignInClick = () => {
    setShowAuthDialog(true);
  };

  const handleShowAIConsultation = () => {
    setCurrentView('ai-consultation');
  };

  const handleShowPropertyManagement = () => {
    setCurrentView('property-management');
  };

  const handleShowFAQ = () => {
    setCurrentView('faq');
  };

  const handleShowContact = () => {
    setCurrentView('contact');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Landing Page */}
      {currentView === 'landing' && (
        <>
          <Header 
            onShowIncomeCalculator={handleShowIncomeCalculator} 
            onSignIn={handleSignInClick}
            onShowFAQ={handleShowFAQ}
            onShowContact={handleShowContact}
          />
          <HeroSection onGetStarted={handleSignInClick} />
          <ConceptSection />
          <HomesSection onLearnMore={() => alert("Development projects details coming soon!")} />
          <PropertiesSection onPropertyClick={handlePropertyClick} />
          <MembershipSection onJoinNow={handleSignInClick} />
          <OwnerDashboard onCalculateIncome={handleShowIncomeCalculator} />
          <LocationsSection />
          <Footer />
        </>
      )}

      {/* User Dashboard */}
      {currentView === 'dashboard' && currentUser && (
        <UserDashboard 
          user={currentUser}
          onLogout={handleLogout}
          onBookProperty={handleShowBooking}
          onManageProperty={handleShowPropertyManagement}
          onShowCalculator={handleShowIncomeCalculator}
          onShowAIConsultation={handleShowAIConsultation}
        />
      )}

      {/* Property Booking */}
      {currentView === 'booking' && currentUser && (
        <PropertyBooking 
          onBack={handleBackToDashboard}
          userType={currentUser.userType}
          ownedPropertyRental={currentUser.ownedProperty?.monthlyRental}
        />
      )}

      {/* Income Calculator */}
      {currentView === 'calculator' && (
        <div className="min-h-screen">
          <div className="container mx-auto px-4 py-8">
            <button 
              onClick={handleHideIncomeCalculator}
              className="mb-4 text-muted-foreground hover:text-foreground"
            >
              ← Back to {currentUser ? 'dashboard' : 'main page'}
            </button>
          </div>
          <IncomeCalculator />
          <Footer />
        </div>
      )}

      {/* AI Consultation */}
      {currentView === 'ai-consultation' && currentUser && (
        <AIConsultation 
          onBack={handleBackToDashboard}
          userType={currentUser.userType}
        />
      )}

      {/* Property Management */}
      {currentView === 'property-management' && currentUser && (
        <PropertyManagement 
          onBack={handleBackToDashboard}
          ownedProperty={currentUser.ownedProperty}
        />
      )}

      {/* FAQ Page */}
      {currentView === 'faq' && (
        <FAQPage onBack={handleBackToLanding} />
      )}

      {/* Contact Page */}
      {currentView === 'contact' && (
        <ContactPage onBack={handleBackToLanding} />
      )}
      
      {/* Dialogs and Modals */}
      <AuthDialog 
        open={showAuthDialog}
        onClose={() => setShowAuthDialog(false)}
        onLogin={handleLogin}
      />
      
      <PropertyDetails 
        property={selectedProperty}
        open={showPropertyDetails}
        onClose={handleClosePropertyDetails}
      />

      <Toaster />
    </div>
  );
}