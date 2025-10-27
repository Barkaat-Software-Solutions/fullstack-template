# SSL Certificates

This directory should contain your SSL certificates for production deployment.

## Development

For development, self-signed certificates are automatically generated in the Docker container.

## Production

Replace the auto-generated certificates with your actual SSL certificates:

1. `cert.pem` - Your SSL certificate (or certificate chain)
2. `key.pem` - Your private key

## Obtaining SSL Certificates

### Option 1: Let's Encrypt (Free)

Use Certbot to obtain free SSL certificates:

```bash
# Install certbot
sudo apt-get install certbot

# Obtain certificate (replace yourdomain.com with your actual domain)
sudo certbot certonly --standalone -d yourdomain.com -d www.yourdomain.com

# Copy certificates
sudo cp /etc/letsencrypt/live/yourdomain.com/fullchain.pem ./cert.pem
sudo cp /etc/letsencrypt/live/yourdomain.com/privkey.pem ./key.pem
```

### Option 2: Commercial Certificate

If you have a commercial SSL certificate:

1. Copy your certificate file to `cert.pem`
2. Copy your private key file to `key.pem`
3. Ensure proper file permissions (600 for key.pem)

```bash
chmod 600 key.pem
chmod 644 cert.pem
```

## Security Notes

- Never commit your private key (`key.pem`) to version control
- Keep your private key secure and backed up
- Regularly renew your certificates (Let's Encrypt certificates expire every 90 days)
- Use strong SSL configurations (see nginx.conf for recommended settings)

## Automatic Renewal

For Let's Encrypt certificates, set up automatic renewal:

```bash
# Add to crontab
0 12 * * * /usr/bin/certbot renew --quiet
```