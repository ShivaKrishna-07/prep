import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

// Open to everyone: the landing ("/" shows it to visitors and the home to signed-in students) and the film's page
const isPublicRoute = createRouteMatcher(['/', '/demo(.*)']);
const isPrivateRoute = createRouteMatcher(['/chatbot', '/profile', '/profile/new', '/profile/edit']);

export default clerkMiddleware(async (auth, req) => {
  if (isPublicRoute(req)) return;
  if (isPrivateRoute(req)) {
    const { userId, redirectToSignUp } = await auth();
    if (!userId) {
      return redirectToSignUp();
    }
  }
});
export const config = {
  matcher: [
    // Skip Next.js internals and all static files (the film too), unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest|mp4|webm)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};