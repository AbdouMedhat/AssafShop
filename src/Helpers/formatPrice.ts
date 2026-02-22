export function formatCurrency(num : number) {
  return new Intl.NumberFormat("en-es", {
    style: "currency" ,
    currency: "EGP"
  }).format(num)
}