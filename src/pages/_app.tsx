import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import Layout from "@/shared/components/Layout";
import { AuthProvider, useAuth } from "@/auth/front/AuthContext";

const PUBLIC_PAGES = ["/login", "/registro"];

function AppContent({ Component, pageProps }: AppProps) {
  const { user, loading } = useAuth();
  const router = useRouter();

  const isPublicPage = PUBLIC_PAGES.includes(router.pathname);

  if (loading) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="text-text-muted text-lg">Cargando...</div>
      </div>
    );
  }

  // Not logged in and not on public page → redirect to login
  if (!user && !isPublicPage) {
    if (typeof window !== "undefined") {
      router.replace("/login");
    }
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="text-text-muted">Redirigiendo...</div>
      </div>
    );
  }

  // On public page → no Layout
  if (isPublicPage) {
    return <Component {...pageProps} />;
  }

  // Authenticated → show with Layout
  return (
    <Layout>
      <Component {...pageProps} />
    </Layout>
  );
}

export default function App(props: AppProps) {
  return (
    <AuthProvider>
      <AppContent {...props} />
    </AuthProvider>
  );
}
