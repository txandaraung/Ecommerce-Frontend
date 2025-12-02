

const LocationInfoStep = ({ formData, setFormData, nextStep, prevStep }: any) => {
   const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    nextStep();
  };
  return (
    <form onSubmit={handleSubmit}>
    <div className="max-w-3xl mx-auto mt-10 bg-white shadow-md rounded-lg p-8">
      <h2 className="text-2xl font-bold mb-6">Location Information</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="col-span-1 md:col-span-2">
          <label className="block text-sm font-medium mb-1">Business Address</label>
          <input
            type="text"
            value={formData.businessAddress || ''}
            onChange={(e) => setFormData({ ...formData, businessAddress: e.target.value })}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            placeholder="e.g., 123 Allen Avenue, Ikeja"
          />
        </div>

        <div>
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
            <option value="Kaduna">Kaduna</option>
            <option value="Kano">Kano</option>
            {/* Add more states as needed */}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">City/Town</label>
          <input
            type="text"
            value={formData.city || ''}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            placeholder="e.g., Ikeja"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Local Government Area (LGA)</label>
          <input
            type="text"
            value={formData.LGA || ''}
            onChange={(e) => setFormData({ ...formData, LGA: e.target.value })}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            placeholder="e.g., Ikeja"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Postal Code</label>
          <input
            type="text"
            value={formData.postalCode || ''}
            onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            placeholder="e.g., 100001"
          />
        </div>

        {/* <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Google Map Link (optional)</label>
          <input
            type="url"
            value={formData.mapLink || ''}
            onChange={(e) => setFormData({ ...formData, mapLink: e.target.value })}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            placeholder="Paste Google Maps location link"
          />
        </div> */}
      </div>

      <div className="flex justify-between mt-8">
        <button
        type="button"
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

export default LocationInfoStep;
