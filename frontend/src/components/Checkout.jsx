import axios from "axios";

export default function Checkout() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const pay = async () => {
    try {
      const { data } = await axios.post(
        "http://localhost:3000/payments/create-order",
        { amount: total * 100 }
      );

      const options = {
        key: "rzp_test_RvkDO9aeVZkXBu",
        amount: data.amount,
        currency: "INR",
        name: "My E-Commerce App",
        description: "Order Payment",
        order_id: data.id,
        handler: async function (response) {
            const user = JSON.parse(localStorage.getItem("user"));

            await axios.post(
                "http://localhost:3000/payments/verify",
                {
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
                cart,
                totalAmount: total,
                },
                {
                headers: {
                    Authorization: `Bearer ${sessionStorage.getItem("token")}`
                }
                }
            );

            alert("Order placed successfully");
            localStorage.removeItem("cart");
            },


        prefill: {
            name: "Test User",
            email: "test@example.com",
            contact: "9999999999"
        },

        notes: {
            address: "Test Address"
        },

        theme: {
            color: "#16a34a"
        }
        };


      const razor = new window.Razorpay(options);
      razor.open();

    } catch (err) {
      console.error(err);
      alert("Payment failed");
    }
  };

  return (
    <button
      onClick={pay}
      className="bg-green-600 text-white px-6 py-2 rounded"
    >
      Pay ₹{total}
    </button>
  );
}
