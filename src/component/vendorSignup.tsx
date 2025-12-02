
import { useState } from 'react';
import VendorStepOne from './vendorRegistration/VendorStepOne';
import BusinessInformationStep from './vendorRegistration/BusinessRegistrationStep';
import LocationInfoStep from './vendorRegistration/LocationInfoSetup';
import SocialRegistration from './vendorRegistration/SocialRegistration';
import PreviewAndSubmitStep from './vendorRegistration/PreviewAndSubmitStep';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { showToastError, showToastSuccess } from '../Utils/alert';
import Loader from '../Utils/Loader';
// import { uploadProfileImage } from './uploadProfileImage';

export default function VendorSignup() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const steps = ['Basic Info', 'Business', 'Location', 'Social', 'Preview'];

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    password: '',
    confirmPassword: '',
    businessName: '',
    businessType: '',
    businessCategory: '',
    yearsInBusiness: '',
    businessAddress: '',
    state: '',
    city: '',
    LGA: '',
    postalCode: '',
    businessPhoneNumber: '',
    businessEmail: '',
    businessDescription: '',
    websiteLink: '',
    whatsAppLink: '',
    instagramLink: '',
    tiktokLink: '',
  });

  const onSubmit = async () => {
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setError(null);
    setLoading(true);

    try {
      // // Upload profile image if provided
      // let profileImageUrl = '';
      // if (formData.profileImage) {
      //   profileImageUrl = await uploadProfileImage(formData.profileImage);
      // }

      // Prepare data for submission
      const requestData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        password: formData.password,
        // profileImageUrl,
        businessName: formData.businessName,
        businessType: formData.businessType,
        businessCategory: formData.businessCategory,
        yearsInBusiness: formData.yearsInBusiness,
        businessAddress: formData.businessAddress,
        state: formData.state,
        city: formData.city,
        lga: formData.LGA,
        postalCode: formData.postalCode,
        businessPhoneNumber: formData.businessPhoneNumber,
        businessEmail: formData.businessEmail,
        businessDescription: formData.businessDescription,
        websiteLink: formData.websiteLink,
        whatsappLink: formData.whatsAppLink,
        instagramLink: formData.instagramLink,
        tiktokLink: formData.tiktokLink,
      };

      // Submit vendor registration
      const response = await axios.post('http://localhost:9090/api/v1/vendors/register', requestData);
      console.log('Vendor registration response:', response.data);
      showToastSuccess("Vendor Registered Successfully")
      navigate('/login'); // Redirect to login page
    } catch (error: any) {
      console.error('Error registering vendor:', error);
      setError(error.response?.data?.message || error.message || 'Failed to register vendor.');
      showToastError(error.response?.data?.message)
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    {loading && <Loader/>}
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-3xl bg-white py-6 px-28 rounded-lg">
        {/* Step Indicator */}
        <div className="flex items-center justify-between mb-6 w-[650px]">
          {steps.map((label, index) => (
            <div key={index} className="flex items-center w-full">
              <div
                className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${
                  step >= index + 1 ? 'bg-[rgb(184,142,47)] text-white' : 'bg-gray-300 text-gray-600'
                }`}
              >
                {index + 1}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`flex-1 h-1 ${step > index + 1 ? 'bg-[rgb(184,142,47)]' : 'bg-gray-300'}`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Error and Loading States */}
        {error && <p className="text-red-600 mb-4">{error}</p>}
        {loading && <p className="text-gray-600 mb-4">Registering vendor...</p>}

        {/* Step Components */}
        {step === 1 && (
          <VendorStepOne
            formData={formData}
            setFormData={setFormData}
            nextStep={() => setStep(2)}
          />
        )}
        {step === 2 && (
          <BusinessInformationStep
            formData={formData}
            setFormData={setFormData}
            nextStep={() => setStep(3)}
            prevStep={() => setStep(1)}
          />
        )}
        {step === 3 && (
          <LocationInfoStep
            formData={formData}
            setFormData={setFormData}
            nextStep={() => setStep(4)}
            prevStep={() => setStep(2)}
          />
        )}
        {step === 4 && (
          <SocialRegistration
            formData={formData}
            setFormData={setFormData}
            nextStep={() => setStep(5)}
            prevStep={() => setStep(3)}
          />
        )}
        {step === 5 && (
          <PreviewAndSubmitStep
            formData={formData}
            prevStep={() => setStep(4)}
            handleSubmit={onSubmit}
          />
        )}
      </div>
    </div>
    </>
  );
}
