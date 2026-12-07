import Link from 'next/link';
import { Box, Typography } from 'soroswap-ui';
import SEO from '../src/components/SEO';

export default function NotFoundPage() {
  return (
    <>
      <SEO title="Page not found - OmniPays" description="The requested page could not be found." />
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h4" gutterBottom>
          Page not found
        </Typography>
        <Typography sx={{ mb: 2 }}>The page you requested does not exist.</Typography>
        <Link href="/">Go home</Link>
      </Box>
    </>
  );
}
