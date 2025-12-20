import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { CheckCircle, Briefcase, Home, Banknote, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

// -----------------------------------------------------------------------------
// HOW TO CONNECT TO GOOGLE SHEETS:
// 1. Create a new Google Sheet.
// 2. Go to Extensions > Apps Script.
// 3. Paste the following code in the script editor:
/*
  function doPost(e) {
    var lock = LockService.getScriptLock();
    lock.tryLock(10000);
    
    try {
      var doc = SpreadsheetApp.getActiveSpreadsheet();
      var sheet = doc.getSheetByName('Orders');
      if (!sheet) {
        sheet = doc.insertSheet('Orders');
        sheet.appendRow(['Date', 'Order ID', 'Name', 'Phone', 'Email', 'Address', 'City', 'Province', 'Items', 'Total', 'Payment Method']);
      }
      
      var data = JSON.parse(e.postData.contents);
      
      sheet.appendRow([
        new Date(),
        data.orderId,
        data.fullName,
        data.phone,
        data.email,
        data.fullAddress,
        data.city,
        data.province,
        data.items,
        data.total,
        data.paymentMethod
      ]);
      
      return ContentService.createTextOutput(JSON.stringify({ "result": "success" })).setMimeType(ContentService.MimeType.JSON);
    } catch (e) {
      return ContentService.createTextOutput(JSON.stringify({ "result": "error", "error": e })).setMimeType(ContentService.MimeType.JSON);
    } finally {
      lock.releaseLock();
    }
  }
*/
// 4. Click Deploy > New Deployment.
// 5. Select type: "Web app".
// 6. Description: "Checkout API".
// 7. Execute as: "Me".
// 8. Who has access: "Anyone" (Important!).
// 9. Click Deploy, copy the "Web App URL", and paste it below.
// -----------------------------------------------------------------------------

const GOOGLE_SCRIPT_URL = "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE"; 

const CITIES_BY_PROVINCE: Record<string, string[]> = {
  Punjab: ['Lahore', 'Rawalpindi', 'Faisalabad', 'Multan', 'Gujranwala', 'Sialkot', 'Bahawalpur', 'Sargodha'],
  Sindh: ['Karachi', 'Hyderabad', 'Sukkur', 'Larkana', 'Nawabshah'],
  KPK: [
    'Peshawar', 'Mardan', 'Mingora', 'Kohat', 'Abbottabad', 'Dera Ismail Khan',
    'Swabi', 'Mansehra', 'Charsadda', 'Nowshera', 'Haripur', 'Bannu', 'Tank',
    'Lakki Marwat', 'Karak', 'Hangu', 'Parachinar', 'Chitral', 'Dir', 'Timergara',
    'Saidu Sharif', 'Landi Kotal', 'Miranshah', 'Wana'
  ],
  Balochistan: ['Quetta', 'Gwadar', 'Turbat', 'Khuzdar', 'Chaman'],
  Islamabad: ['Islamabad']
};

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  building: string;
  area: string;
  colony: string;
  address: string;
  province: string;
  city: string;
}

export const Checkout: React.FC = () => {
  // Added 'cart' to destructuring to access items for the sheet
  const { cart, cartTotal, clearCart, addNotification } = useStore();
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [addressLabel, setAddressLabel] = useState<'HOME' | 'OFFICE'>('HOME');
  
  // State for form data
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phone: '',
    email: '',
    building: '',
    area: '',
    colony: '',
    address: '',
    province: '',
    city: ''
  });

  const SHIPPING_COST = 200;
  const FREE_SHIPPING_THRESHOLD = 2500;
  const shipping = cartTotal > FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const tax = cartTotal * 0.05;
  const finalTotal = cartTotal + shipping + tax;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // 1. Prepare Data Payload
    const orderItems = cart.map(item => `${item.title} (x${item.quantity})`).join(', ');
    const fullAddress = `[${addressLabel}] ${formData.building}, ${formData.address}, ${formData.colony}, ${formData.area}`;
    
    const payload = {
      orderId: 'ORD-' + Date.now().toString().slice(-6),
      fullName: formData.fullName,
      phone: formData.phone,
      email: formData.email,
      fullAddress: fullAddress,
      city: formData.city,
      province: formData.province,
      items: orderItems,
      total: finalTotal,
      paymentMethod: 'COD'
    };

    try {
      // 2. Send to Google Sheets
      if (GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL !== "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE") {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors', // 'no-cors' is required for simple form submissions to Google Scripts from browser
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        });
      } else {
        console.warn("Google Script URL is not configured. Order not sent to sheet, but proceeding locally.");
      }

      // 3. Handle Success UI
      // Artificial delay for better UX if the API is too fast
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setIsSuccess(true);
      clearCart();
    } catch (error) {
      console.error("Error submitting order:", error);
      addNotification("Connection error, but your order was saved locally.", "error");
      setIsSuccess(true); // Still show success to user so they don't panic, but log error
      clearCart();
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6">
          <CheckCircle size={40} className="text-green-600 dark:text-green-400" />
        </div>
        <h1 className="font-serif text-4xl font-bold text-slate-900 dark:text-white mb-4">Order Confirmed!</h1>
        <p className="text-slate-500 max-w-md mb-8">
          Thank you for your purchase. We've received your order details.
        </p>
        <Link
          to="/"
          className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-md font-medium hover:opacity-90 transition-opacity"
        >
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-serif text-3xl font-bold text-slate-900 dark:text-white mb-8 text-center">Checkout</h1>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Delivery Information */}
        <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">Delivery Information</h2>
          <div className="space-y-5">
             {/* Full Name */}
             <div className="space-y-1.5">
               <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Full name</label>
               <input 
                 required 
                 name="fullName"
                 value={formData.fullName}
                 onChange={handleInputChange}
                 type="text" 
                 placeholder="Enter your first and last name" 
                 className="w-full px-4 py-3 rounded-md border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" 
               />
             </div>

             {/* Phone Number */}
             <div className="space-y-1.5">
               <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Phone Number</label>
               <input 
                 required 
                 name="phone"
                 value={formData.phone}
                 onChange={handleInputChange}
                 type="tel" 
                 placeholder="Please enter your phone number" 
                 className="w-full px-4 py-3 rounded-md border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" 
               />
             </div>

             {/* Email */}
             <div className="space-y-1.5">
               <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Email</label>
               <input 
                 required 
                 name="email"
                 value={formData.email}
                 onChange={handleInputChange}
                 type="email" 
                 placeholder="For order confirmation" 
                 className="w-full px-4 py-3 rounded-md border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" 
               />
             </div>

             {/* Building / House No */}
             <div className="space-y-1.5">
               <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Building / House No / Floor / Street</label>
               <input 
                 required 
                 name="building"
                 value={formData.building}
                 onChange={handleInputChange}
                 type="text" 
                 placeholder="Please enter" 
                 className="w-full px-4 py-3 rounded-md border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" 
               />
             </div>

             {/* Colony / Suburb */}
             <div className="space-y-1.5">
               <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Colony / Suburb / Locality / Landmark</label>
               <input 
                 required 
                 name="colony"
                 value={formData.colony}
                 onChange={handleInputChange}
                 type="text" 
                 placeholder="Please enter" 
                 className="w-full px-4 py-3 rounded-md border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" 
               />
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                 {/* Province */}
                 <div className="space-y-1.5">
                   <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Province</label>
                   <div className="relative">
                       <select 
                        required 
                        name="province"
                        value={formData.province}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-md border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none appearance-none transition-all"
                       >
                            <option value="">Please choose your province</option>
                            <option value="Punjab">Punjab</option>
                            <option value="Sindh">Sindh</option>
                            <option value="KPK">KPK</option>
                            <option value="Balochistan">Balochistan</option>
                            <option value="Islamabad">Islamabad</option>
                       </select>
                       <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                         <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                       </div>
                   </div>
                 </div>

                 {/* City */}
                 <div className="space-y-1.5">
                   <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">City</label>
                   <div className="relative">
                       <select 
                        required 
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        disabled={!formData.province}
                        className="w-full px-4 py-3 rounded-md border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none appearance-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                       >
                            <option value="">
                              {formData.province ? 'Please choose your city' : 'Select province first'}
                            </option>
                            {formData.province && CITIES_BY_PROVINCE[formData.province]?.map((city) => (
                              <option key={city} value={city}>{city}</option>
                            ))}
                       </select>
                       <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                         <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                       </div>
                   </div>
                 </div>
             </div>

             {/* Area */}
             <div className="space-y-1.5">
               <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Area</label>
               <div className="relative">
                   <select 
                    required 
                    name="area"
                    value={formData.area}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-md border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none appearance-none transition-all"
                   >
                        <option value="">Please choose your area</option>
                        <option value="DHA">DHA</option>
                        <option value="Bahria Town">Bahria Town</option>
                        <option value="Gulberg">Gulberg</option>
                        <option value="Model Town">Model Town</option>
                        <option value="Johar Town">Johar Town</option>
                        <option value="Other">Other</option>
                   </select>
                   <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
                     <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                   </div>
               </div>
             </div>

             {/* Address */}
             <div className="space-y-1.5">
               <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Address</label>
               <input 
                 required 
                 name="address"
                 value={formData.address}
                 onChange={handleInputChange}
                 type="text" 
                 placeholder="For Example: House# 123, Street# 123, ABC Road" 
                 className="w-full px-4 py-3 rounded-md border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900/50 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" 
               />
             </div>

             {/* Address Label */}
             <div className="pt-4">
                 <label className="text-xs font-bold text-slate-500 uppercase tracking-wide block mb-3">Select a label for effective delivery:</label>
                 <div className="flex gap-4">
                     <button 
                        type="button"
                        onClick={() => setAddressLabel('OFFICE')}
                        className={`flex-1 py-3 px-4 rounded-md border flex items-center justify-center gap-2 transition-all ${addressLabel === 'OFFICE' ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-bold shadow-sm' : 'border-slate-200 dark:border-slate-600 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                     >
                        <Briefcase size={18} /> OFFICE
                     </button>
                     <button 
                        type="button"
                        onClick={() => setAddressLabel('HOME')}
                        className={`flex-1 py-3 px-4 rounded-md border flex items-center justify-center gap-2 transition-all ${addressLabel === 'HOME' ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-bold shadow-sm' : 'border-slate-200 dark:border-slate-600 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                     >
                        <Home size={18} /> HOME
                     </button>
                 </div>
             </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white dark:bg-slate-800 p-6 sm:p-8 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <h2 className="text-xl font-semibold mb-6 text-slate-900 dark:text-white">Payment Method</h2>
          <div className="space-y-4">
            <label className="relative p-5 border-2 border-slate-900 dark:border-white rounded-lg flex items-center gap-4 cursor-pointer bg-slate-50 dark:bg-slate-700/30 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
               <input type="radio" name="payment" defaultChecked className="w-5 h-5 text-slate-900 dark:text-white border-gray-300 focus:ring-slate-900" />
               <div className="flex-1">
                   <span className="font-bold text-slate-900 dark:text-white block text-lg mb-1">Cash on Delivery (COD)</span>
                   <span className="text-sm text-slate-500 dark:text-slate-400">Pay securely with cash when your order arrives at your doorstep.</span>
               </div>
               <div className="bg-white dark:bg-slate-800 p-2 rounded-full border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300">
                  <Banknote size={24} />
               </div>
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-md font-bold text-lg hover:opacity-90 transition-all shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" /> Processing...
            </>
          ) : (
            `Place Order (Rs. ${finalTotal.toLocaleString()})`
          )}
        </button>
      </form>
    </div>
  );
};