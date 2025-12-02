
const PreviewAndSubmitStep = ({ formData, prevStep, handleSubmit }: any) => {
  return (
    <div className="max-w-4xl mx-auto mt-10 bg-white shadow-md rounded-lg p-8">
      <h2 className="text-2xl font-bold mb-6">Step 5: Preview & Submit</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
        {/* Basic Info */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Basic Information</h3>
          <p><span className="font-medium">Full Name:</span> {formData.fullName}</p>
          <p><span className="font-medium">Email:</span> {formData.email}</p>
          <p><span className="font-medium">Phone:</span> {formData.phoneNumber}</p>
          <p><span className="font-medium">Password:</span> ********</p>
        </div>

        {/* Business Info */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Business Information</h3>
          <p><span className="font-medium">Business Name:</span> {formData.businessName}</p>
          <p><span className="font-medium">Type:</span> {formData.businessType}</p>
          <p><span className="font-medium">Category:</span> {formData.businessCategory}</p>
          <p><span className="font-medium">Years in Business:</span> {formData.yearsInBusiness}</p>
          <p><span className="font-medium">Description:</span> {formData.businessDescription}</p>
          {/* <p><span className="font-medium">Website/Social:</span> {formData.businessWebsite}</p> */}
        </div>

        {/* Location Info */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Location</h3>
          <p><span className="font-medium">Address:</span> {formData.businessAddress}</p>
          <p><span className="font-medium">City:</span> {formData.city}</p>
          <p><span className="font-medium">State:</span> {formData.state}</p>
          <p><span className="font-medium">LGA:</span> {formData.LGA}</p>
          <p><span className="font-medium">Postal Code:</span> {formData.postalCode}</p>
          <p><span className="font-medium">Map Link:</span> {formData.mapLink || 'N/A'}</p>
        </div>

        {/* Document Info */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Social Links</h3>
          <p><span className="font-medium">Website Link</span> {formData.websiteLink}</p>
          <p><span className="font-medium">Whatsapp Link</span> {formData.whatsAppLink}</p>
          <p><span className="font-medium">Instagram Link</span> {formData.instagramLink}</p>
           <p><span className="font-medium">Tiktok Link</span> {formData.tiktokLink}</p>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={prevStep}
          className="bg-gray-200 text-black px-4 py-2 rounded-md hover:bg-gray-300"
        >
          Back
        </button>
        <button
          onClick={handleSubmit}
          className="bg-[rgb(184,142,47)] text-white px-6 py-2 rounded-md hover:bg-[rgb(184,142,47)]"
        >
          Submit Registration
        </button>
      </div>
    </div>
  );
};

export default PreviewAndSubmitStep;
