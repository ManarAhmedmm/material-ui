import React from 'react';
import {
  AppBar, Toolbar, Typography, Button, Box, Container,
  Card, CardContent, CardMedia, TextField, Grid
} from '@mui/material';

const navItems = ['Home', 'Menu', 'Contact', 'About'];

const menuItems = [
  { title: 'Steak Deluxe', desc: 'Juicy grilled steak with sauce.', price: '$18.99', img: 'steak' },
  { title: 'Chicken Alfredo', desc: 'Creamy pasta with grilled chicken.', price: '$13.99', img: 'pasta' },
  { title: 'Chocolate Cake', desc: 'Rich chocolate dessert.', price: '$8.99', img: 'dessert' },
  { title: 'Burger Special', desc: 'Loaded beef burger with cheese.', price: '$10.99', img: 'burger' },
  { title: 'Fresh Salad', desc: 'Healthy green mix.', price: '$6.99', img: 'salad' },
  { title: 'Pizza Italian', desc: 'Authentic Italian pizza.', price: '$11.99', img: 'pizza' },
];

function App() {
  return (
    <Box sx={{ flexGrow: 1, bgcolor: '#0f0f1a', color: '#fff' }}>

      {/* Navbar */}
      <AppBar position="sticky" sx={{ bgcolor: '#1a1a2e' }}>
        <Container>
          <Toolbar sx={{ justifyContent: 'space-between' }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#e94560' }}>
               Elite Food
            </Typography>

            <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
              {navItems.map((item) => (
                <Button key={item} sx={{
                  color: '#fff',
                  mx: 1,
                  '&:hover': { color: '#e94560' }
                }}>
                  {item}
                </Button>
              ))}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Hero */}
      <Box sx={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(15,15,26,0.9)), url('https://images.unsplash.com/photo-1555992336-03a23c7b20ee')`,
        backgroundSize: 'cover',
        height: '90vh',
        display: 'flex',
        alignItems: 'center',
        textAlign: 'center'
      }}>
        <Container>
          <Typography variant="h2" sx={{ fontWeight: 'bold', mb: 2 }}>
            Taste Luxury 
          </Typography>
          <Typography sx={{ mb: 4, opacity: 0.8 }}>
            Where every meal feels like a masterpiece
          </Typography>

          <Button variant="contained" sx={{
            bgcolor: '#e94560',
            px: 5,
            borderRadius: '25px',
            '&:hover': { bgcolor: '#c72c48' }
          }}>
            Explore Menu
          </Button>
        </Container>
      </Box>

   
      <Container sx={{ py: 10 }}>
        <Typography variant="h4" textAlign="center" sx={{ mb: 6 }}>
          Our Special Menu
        </Typography>

        <Grid container spacing={4}>
          {menuItems.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card sx={{
                bgcolor: '#1a1a2e',
                borderRadius: 4,
                overflow: 'hidden',
                position: 'relative',
                '&:hover': {
                  transform: 'translateY(-10px)',
                  boxShadow: '0 15px 40px rgba(0,0,0,0.5)',
                  transition: '0.3s'
                }
              }}>
                <CardMedia
                  component="img"
                  height="220"
                  image={`https://plus.unsplash.com/premium_photo-1670740967011-86730910a2e5?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D`}
                />

                <CardContent>
                  <Typography variant="h6">{item.title}</Typography>
                  <Typography sx={{ opacity: 0.7 }}>{item.desc}</Typography>
                  <Typography sx={{ color: '#e94560', mt: 1 }}>
                    {item.price}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

 
      <Box sx={{
        py: 10,
        background: 'linear-gradient(135deg, #1a1a2e, #16213e)'
      }}>
        <Container maxWidth="md">
          <Box sx={{
            backdropFilter: 'blur(15px)',
            background: 'rgba(255,255,255,0.05)',
            borderRadius: 4,
            p: 5,
            boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
          }}>

            <Typography variant="h4" textAlign="center" sx={{ mb: 4 }}>
              Contact Us 
            </Typography>

            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  label="Your Name"
                  fullWidth
                  variant="outlined"
                  InputProps={{ style: { color: '#fff' } }}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  label="Your Email"
                  fullWidth
                  InputProps={{ style: { color: '#fff' } }}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  label="Your Message"
                  multiline
                  rows={4}
                  fullWidth
                  InputProps={{ style: { color: '#fff' } }}
                />
              </Grid>

              <Grid item xs={12} textAlign="center">
                <Button variant="contained" sx={{
                  bgcolor: '#e94560',
                  px: 6,
                  borderRadius: '25px',
                  '&:hover': { bgcolor: '#c72c48' }
                }}>
                  Send 
                </Button>
              </Grid>
            </Grid>

            <Box sx={{ textAlign: 'center', mt: 5, opacity: 0.7 }}>
              <Typography>Cairo, Egypt</Typography>
              <Typography>01000000000</Typography>
              <Typography>Instagram | Facebook</Typography>
            </Box>

          </Box>
        </Container>
      </Box>

      {/* About */}
      <Box sx={{ py: 10 }}>
        <Container maxWidth="md">
          <Typography variant="h4" textAlign="center" sx={{ mb: 3 }}>
            About Us
          </Typography>
          <Typography textAlign="center" sx={{ opacity: 0.7 }}>
            We deliver a unique dining experience blending luxury with flavor.
          </Typography>
        </Container>
      </Box>

    </Box>
  );
}

export default App;