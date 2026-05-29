export const metadata = {
  title: "The Digital Manager",
  description: "Premium Digital Marketing Agency"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
