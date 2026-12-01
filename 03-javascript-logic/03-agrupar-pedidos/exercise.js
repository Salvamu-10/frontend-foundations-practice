export function groupOrdersByStatus(orders) {
  const groupedOrders = {};

  for (const order of orders) {
    const status = order.status;

    if (groupedOrders[status] === undefined) {
      groupedOrders[status] = {
        count: 0,
        total: 0,
      };
    }

    groupedOrders[status].count++;
    groupedOrders[status].total += order.total;
  }

  return groupedOrders;
}
