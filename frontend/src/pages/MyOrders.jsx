import React, { useEffect, useState } from "react";
import API from "../api/api";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await API.get("/orders/my-orders");
        setOrders(data);
      } catch (error) {
        alert("Please login to view your orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700";

      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      case "Cancelled":
        return "bg-red-100 text-red-700";

      case "Shipped":
        return "bg-blue-100 text-blue-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center text-xl font-semibold">
        Loading Orders...
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center">
        <h2 className="text-3xl font-bold text-gray-700">
          No Orders Found
        </h2>

        <p className="text-gray-500 mt-2">
          Start shopping to see your orders here.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-8 text-center">
          My Orders
        </h1>

        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white rounded-xl shadow-lg mb-8 overflow-hidden hover:shadow-xl transition"
          >

            {/* Header */}
            <div className="bg-gray-50 border-b px-6 py-4 flex flex-col md:flex-row md:justify-between md:items-center">

              <div>
                <p className="font-semibold">
                  Order ID
                </p>

                <p className="text-sm text-gray-500 break-all">
                  {order._id}
                </p>
              </div>

              <div className="mt-3 md:mt-0 text-right">
                <p className="text-sm text-gray-500">
                  {new Date(
                    order.createdAt
                  ).toLocaleDateString()}
                </p>

                <span
                  className={`inline-block mt-2 px-4 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                    order.status
                  )}`}
                >
                  {order.status}
                </span>
              </div>

            </div>

            {/* Products */}
            <div className="p-6">

              {order.orderItems.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-5 items-center border-b last:border-none py-4"
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-28 rounded-lg object-cover border"
                  />

                  <div className="flex-1">

                    <h2 className="font-semibold text-lg">
                      {item.name}
                    </h2>

                    <p className="text-gray-500 mt-1">
                      Quantity : {item.qty}
                    </p>

                    <p className="text-gray-500">
                      Price : ₹{item.price}
                    </p>

                  </div>

                  <div className="font-bold text-lg">
                    ₹{item.qty * item.price}
                  </div>

                </div>
              ))}

            </div>

            {/* Footer */}
            <div className="bg-gray-50 border-t px-6 py-4 flex justify-between items-center">

              <p className="text-lg font-semibold">
                Total Amount
              </p>

              <p className="text-2xl font-bold text-green-600">
                ₹{order.totalPrice}
              </p>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default MyOrders;