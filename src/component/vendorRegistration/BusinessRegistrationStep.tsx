
// interface BusinessInformationStepProps {
//   formData: any;
//   setFormData: (data: any) => void;
//   nextStep: () => void;
//   prevStep: () => void;
// }


const BusinessInformationStep = ({ formData, setFormData, nextStep, prevStep }: any) => {

   const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    nextStep();
  };
  return (
    <form onSubmit={handleSubmit}>
    <div className="max-w-3xl mx-auto mt-10 bg-white shadow-md rounded-lg p-8">
      <h2 className="text-2xl font-bold mb-6">Business Information</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-1">Business Name</label>
          <input
            type="text"
            value={formData.businessName || ''}
            onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            placeholder="E.g., Daniel's Electronics"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Business Type</label>
          <select
            value={formData.businessType || ''}
            onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
          >
            <option value="">Select type</option>
            <option value="Retail">Retail</option>
            <option value="Service">Service</option>
            <option value="Wholesale">Wholesale</option>
            <option value="Manufacturer">Manufacturer</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Business Category</label>
          <select
            value={formData.businessCategory || ''}
            onChange={(e) => setFormData({ ...formData, businessCategory: e.target.value })}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
          >
            <option value="">Select category</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Food">Food</option>
            <option value="Home & Living">Home & Living</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Years in Business</label>
          <input
            type="number"
            min="0"
            value={formData.yearsInBusiness || ''}
            onChange={(e) => setFormData({ ...formData, yearsInBusiness: e.target.value })}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
          />
        </div>

        {/* <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Business Address</label>
          <input
            type="text"
            value={formData.businessAddress || ''}
            onChange={(e) => setFormData({ ...formData, businessAddress: e.target.value })}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
          />
        </div> */}

        {/* <div>
          <label className="block text-sm font-medium mb-1">State</label>
          <select
            value={formData.state || ''}
            onChange={(e) => setFormData({ ...formData, state: e.target.value })}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
          >
            <option value="">Select state</option>
            <option value="Lagos">Lagos</option>
            <option value="Abuja">Abuja</option>
            <option value="Oyo">Oyo</option>
            <option value="Rivers">Rivers</option>
          </select>
        </div> */}

        {/* <div>
          <label className="block text-sm font-medium mb-1">City/Town</label>
          <input
            type="text"
            value={formData.city || ''}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
          />
        </div> */}

        <div>
          <label className="block text-sm font-medium mb-1">Business Phone Number</label>
          <input
            type="tel"
            value={formData.businessPhoneNumber || ''}
            onChange={(e) => setFormData({ ...formData, businessPhoneNumber: e.target.value })}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            placeholder="e.g. 08012345678"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Business Email</label>
          <input
            type="email"
            value={formData.businessEmail || ''}
            onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Business Description</label>
          <textarea
            rows={3}
            value={formData.businessDescription || ''}
            onChange={(e) => setFormData({ ...formData, businessDescription: e.target.value })}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            placeholder="Describe your business briefly"
          />
        </div>

        {/* <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Website or Social Media (optional)</label>
          <input
            type="url"
            value={formData.businessWebsite || ''}
            onChange={(e) => setFormData({ ...formData, businessWebsite: e.target.value })}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            placeholder="https://yourbusiness.com / IG / Facebook"
          />
        </div> */}
      </div>

      <div className="flex justify-between mt-8">
        <button type="button"
          onClick={prevStep}
          className="bg-gray-200 text-black px-4 py-2 rounded-md hover:bg-gray-300"
        >
          Back
        </button>
        <button
          type="submit"
          className="bg-[rgb(184,142,47)] text-white px-6 py-2 rounded-md hover:bg-[rgb(184,142,47)]"
        >
          Next
        </button>
      </div>
    </div>
    </form>
  );
};

export default BusinessInformationStep;
