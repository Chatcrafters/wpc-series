export const metadata = {
  title: 'WPC Series - Destination Pickleball | Play the World',
  description: 'The world\'s largest pickleball tournament series. 80+ events across 15+ countries on 4 continents.',
  keywords: 'pickleball, WPC, World Pickleball Championship, tournament, destination pickleball',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
