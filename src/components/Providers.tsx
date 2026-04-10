"use client"
import {store} from "../store/store"
import {Provider} from "react-redux"
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className="min-h-full flex flex-col">
         <Provider store={store}>
        {children}
         </Provider>
      </body>
    </html>
  );
}