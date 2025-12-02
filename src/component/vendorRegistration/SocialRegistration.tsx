
const SocialRegistration = ({ formData, setFormData, nextStep, prevStep }: any) => {
   const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    nextStep();
  };
  return (
    <form onSubmit={handleSubmit}>
    <div className="max-w-3xl mx-auto mt-10 bg-white shadow-md rounded-lg p-8">
      <h2 className="text-2xl font-bold mb-6">Step 4: Socials</h2>

      <div className=" grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="col-span-1 md:col-span-2">
          <label className="block text-sm font-medium mb-1">Website Link</label>
          <input
            type="text"
            value={formData.websiteLink || ''}
            onChange={(e) => setFormData({ ...formData, websiteLink: e.target.value })}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            placeholder="Website Link"
          />
        </div>
         <div className="col-span-1 md:col-span-2">
          <label className="block text-sm font-medium mb-1">Whatsapp Link</label>
          <input
            type="text"
            value={formData.whatsappLink || ''}
            onChange={(e) => setFormData({ ...formData, whatsappLink: e.target.value })}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            placeholder="WhatsApp Link"
          />
        </div>
         <div className="col-span-1 md:col-span-2">
          <label className="block text-sm font-medium mb-1">Instagram Link</label>
          <input
            type="text"
            value={formData.instagramLink || ''}
            onChange={(e) => setFormData({ ...formData, instagramLink: e.target.value })}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            placeholder="Instagram Link"
          />
        </div>
         <div className="col-span-1 md:col-span-2">
          <label className="block text-sm font-medium mb-1">Tiktok Link</label>
          <input
            type="text"
            value={formData.tiktokLink || ''}
            onChange={(e) => setFormData({ ...formData, tiktokLink: e.target.value })}
            className="w-full border border-gray-300 px-3 py-2 rounded-md"
            placeholder="Tiktok Link"
          />
        </div>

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

export default SocialRegistration;
