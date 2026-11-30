package com.shopeasy.Domain.ORD;

import com.shopeasy.Foundation.entities.Courier;
import com.shopeasy.Foundation.entities.Order;

public record CourierDisplayData(long courierId, String name, String status, double longitude, double latitude,
                                 Long orderId, boolean courierAccepted) {
    public static CourierDisplayData from(Courier courier) {
        return from(courier, null);
    }

    public static CourierDisplayData from(Courier courier, Order order) {
        return new CourierDisplayData(courier.getAccountId(), courier.getFullName(), courier.getStatus().name(),
                courier.getLongitude(), courier.getLatitude(),
                order == null ? null : order.getOrderId(),
                order != null && order.isCourierAccepted());
    }
}
