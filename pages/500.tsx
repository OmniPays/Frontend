import Link from 'next/link';
import { Box, Typography } from 'soroswap-ui';
import SEO from '../src/components/SEO';

export default function ErrorPage() {
  return (
    <>
      <SEO title="Error - OmniPays" description="An unexpected error occurred." />
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h4" gutterBottom>
          Something went wrong
        </Typography>
        <Typography sx={{ mb: 2 }}>An unexpected error occurred. Please try again.</Typography>
        <Link href="/">Go home</Link>
      </Box>
    </>
  );
}
