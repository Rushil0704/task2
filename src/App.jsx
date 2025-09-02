import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "./App.css";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const App = () => {
	const [formData, setFormData] = useState({
		spaName: "",
		city: "",
		area: "",
		price: "",
		timing: "",
		images: [], // <-- added images inside formData
	});

	const [loading, setLoading] = useState(false);

	// Input handle
	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	// Multiple image handle
	const handleImageChange = (e) => {
		if (e.target.files) {
			const fileArray = Array.from(e.target.files);
			setFormData((prev) => ({
				...prev,
				images: fileArray, // save images directly in formData
			}));
		}
	};

	// Submit Function
	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);

		try {
			const payload = new FormData();
			payload.append("spa_name", formData.spaName);
			payload.append("city", formData.city);
			payload.append("area", formData.area);
			payload.append("price", formData.price);
			payload.append("timing", formData.timing + ":00");

			formData.images.forEach((img) => {
				payload.append("images", img);
			});

			const response = await fetch(
				"http://20.193.149.47:2242/spas/vendor-spa-update-test/1/",
				{
					method: "PUT",
					body: payload,
				}
			);

			if (!response.ok) {
				throw new Error("Failed to submit form");
			}

			const result = await response.json();
			console.log("Success:", result);
			alert("Form submitted successfully!");
		} catch (error) {
			console.error("Error:", error);
			alert("Something went wrong!");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
			<div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-6xl">
				{/* Left Section - Form */}
				<div className="bg-white shadow-lg rounded-2xl p-6">
					<h2 className="text-xl font-bold mb-4">Spa Form</h2>
					<form className="space-y-4" onSubmit={handleSubmit}>
						{/* Spa Name */}
						<div>
							<label className="block font-medium">
								Spa Name
							</label>
							<input
								type="text"
								name="spaName"
								value={formData.spaName}
								onChange={handleChange}
								className="w-full border rounded-lg p-2 mt-1"
								placeholder="Enter Spa Name"
								required
							/>
						</div>

						{/* City */}
						<div>
							<label className="block font-medium">City</label>
							<input
								type="text"
								name="city"
								value={formData.city}
								onChange={handleChange}
								className="w-full border rounded-lg p-2 mt-1"
								placeholder="Enter City"
								required
							/>
						</div>

						{/* Area */}
						<div>
							<label className="block font-medium">Area</label>
							<input
								type="text"
								name="area"
								value={formData.area}
								onChange={handleChange}
								className="w-full border rounded-lg p-2 mt-1"
								placeholder="Enter Area"
								required
							/>
						</div>

						{/* Images */}
						<div>
							<label className="block font-medium">Images</label>
							<input
								type="file"
								multiple
								onChange={handleImageChange}
								className="w-full border rounded-lg p-2 mt-1"
								accept="image/*"
							/>
						</div>

						{/* Price */}
						<div>
							<label className="block font-medium">Price</label>
							<input
								type="number"
								name="price"
								value={formData.price}
								onChange={handleChange}
								className="w-full border rounded-lg p-2 mt-1"
								placeholder="Enter Price"
								required
							/>
						</div>

						{/* Timing */}
						<div>
							<label className="block font-medium">Timing</label>
							<input
								type="time"
								name="timing"
								value={formData.timing}
								onChange={handleChange}
								className="w-full border rounded-lg p-2 mt-1"
								required
							/>
						</div>

						{/* Submit Button */}
						<button
							type="submit"
							disabled={loading}
							className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
						>
							{loading ? "Submitting..." : "Submit"}
						</button>
					</form>
				</div>

				{/* Right Section - Live Preview */}
				<div className="bg-white shadow-lg rounded-2xl p-6">
					<h2 className="text-xl font-bold mb-4">Live Preview</h2>
					<div className="space-y-3">
						<p>
							<span className="font-semibold">Spa Name:</span>{" "}
							{formData.spaName || "N/A"}
						</p>
						<p>
							<span className="font-semibold">City:</span>{" "}
							{formData.city || "N/A"}
						</p>
						<p>
							<span className="font-semibold">Area:</span>{" "}
							{formData.area || "N/A"}
						</p>
						<p>
							<span className="font-semibold">Price:</span>{" "}
							{formData.price ? `₹${formData.price}` : "N/A"}
						</p>
						<p>
							<span className="font-semibold">Timing:</span>{" "}
							{formData.timing || "N/A"}
						</p>

						{/* Swiper Images */}
						{formData.images && formData.images.length > 0 ? (
							<Swiper
								spaceBetween={10}
								slidesPerView={1}
								navigation
								modules={[Navigation]}
								className="h-56 w-full"
							>
								{formData.images.map((img, idx) => (
									<SwiperSlide key={idx}>
										<img
											src={URL.createObjectURL(img)}
											alt={`Spa ${idx}`}
											className="w-full h-56 object-cover"
										/>
									</SwiperSlide>
								))}
							</Swiper>
						) : (
							<div className="w-full h-56 bg-gray-100 flex items-center justify-center text-gray-400">
								No Image
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};

export default App;
