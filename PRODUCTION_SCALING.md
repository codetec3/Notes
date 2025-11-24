# Production Scaling Guide

This document outlines strategies and best practices for scaling the Notes App for production deployment.

## Backend Scaling

### 1. Environment Configuration

**Production Environment Variables:**
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/notesapp?retryWrites=true&w=majority
JWT_SECRET=<strong_random_secret_256_bits>
JWT_EXPIRE=7d
```

**Security Best Practices:**
- Use strong, randomly generated JWT secrets (minimum 256 bits)
- Store secrets in environment variables, never in code
- Use MongoDB Atlas or managed MongoDB service
- Enable MongoDB authentication and IP whitelisting

### 2. Database Optimization

**Indexes:**
```javascript
// Already implemented in Note model
noteSchema.index({ user: 1, createdAt: -1 });

// Additional recommended indexes
userSchema.index({ email: 1 }); // Unique index already exists
noteSchema.index({ user: 1, tags: 1 }); // For tag filtering
noteSchema.index({ user: 1, isPinned: -1, createdAt: -1 }); // For pinned notes
```

**Connection Pooling:**
```javascript
// In server.js, update MongoDB connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  maxPoolSize: 10, // Maintain up to 10 socket connections
  serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
  socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
});
```

### 3. Performance Optimization

**Add Response Compression:**
```bash
npm install compression
```

```javascript
// In server.js
const compression = require('compression');
app.use(compression());
```

**Add Rate Limiting:**
```bash
npm install express-rate-limit
```

```javascript
// In server.js
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);

// Stricter limit for auth routes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5
});
app.use('/api/auth/', authLimiter);
```

**Add Helmet for Security Headers:**
```bash
npm install helmet
```

```javascript
// In server.js
const helmet = require('helmet');
app.use(helmet());
```

### 4. Logging and Monitoring

**Add Winston Logger:**
```bash
npm install winston
```

```javascript
// utils/logger.js
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}

module.exports = logger;
```

**Add Request Logging:**
```bash
npm install morgan
```

```javascript
// In server.js
const morgan = require('morgan');
app.use(morgan('combined'));
```

### 5. Horizontal Scaling

**Using PM2:**
```bash
npm install -g pm2
pm2 start server.js -i max
pm2 save
pm2 startup
```

**Using Cluster Mode:**
```javascript
// cluster.js
const cluster = require('cluster');
const os = require('os');

if (cluster.isMaster) {
  const numWorkers = os.cpus().length;
  console.log(`Master ${process.pid} is running`);
  console.log(`Starting ${numWorkers} workers...`);

  for (let i = 0; i < numWorkers; i++) {
    cluster.fork();
  }

  cluster.on('exit', (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} died`);
    cluster.fork();
  });
} else {
  require('./server.js');
  console.log(`Worker ${process.pid} started`);
}
```

**Load Balancer Configuration:**
- Use Nginx or AWS Application Load Balancer
- Configure sticky sessions if needed (not required for stateless JWT)
- Health check endpoint: `GET /api/health`

### 6. Caching Strategy

**Redis for Session/Token Caching:**
```bash
npm install redis
```

```javascript
// utils/cache.js
const redis = require('redis');
const client = redis.createClient({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT
});

// Cache user data
async function cacheUser(userId, userData) {
  await client.setex(`user:${userId}`, 3600, JSON.stringify(userData));
}

// Cache notes list
async function cacheNotes(userId, page, notes) {
  await client.setex(`notes:${userId}:${page}`, 300, JSON.stringify(notes));
}
```

### 7. Database Scaling

**MongoDB Atlas Recommendations:**
- Use M10 cluster or higher for production
- Enable automatic backups
- Configure read preferences for read-heavy workloads
- Use connection string with replica set

**Sharding (for very large scale):**
- Shard by user ID
- Implement proper shard key strategy

## Frontend Scaling

### 1. Build Optimization

**Production Build:**
```bash
npm run build
```

**Environment Variables:**
```env
REACT_APP_API_URL=https://api.yourdomain.com/api
```

### 2. Code Splitting

**Lazy Loading Routes:**
```javascript
// In App.js
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Profile = lazy(() => import('./pages/Profile'));

// Wrap routes
<Suspense fallback={<div>Loading...</div>}>
  <Routes>
    <Route path="/dashboard" element={<Dashboard />} />
  </Routes>
</Suspense>
```

### 3. Asset Optimization

**Image Optimization:**
- Use WebP format for images
- Implement lazy loading for images
- Use CDN for static assets

**Bundle Analysis:**
```bash
npm install --save-dev webpack-bundle-analyzer
npm run build
npx webpack-bundle-analyzer build/static/js/*.js
```

### 4. Caching Strategy

**Service Worker (PWA):**
```bash
npm install workbox-webpack-plugin
```

**CDN Configuration:**
- Serve static assets from CDN (CloudFront, Cloudflare)
- Cache static assets with long TTL
- Use versioned filenames for cache busting

### 5. Performance Monitoring

**Add Error Tracking:**
```bash
npm install @sentry/react
```

```javascript
// In index.js
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: process.env.REACT_APP_SENTRY_DSN,
  environment: process.env.NODE_ENV,
});
```

### 6. Deployment Options

**Static Hosting:**
- **Netlify**: Connect GitHub repo, set build command: `npm run build`, publish directory: `build`
- **Vercel**: Connect GitHub repo, framework preset: Create React App
- **AWS S3 + CloudFront**: Upload build folder to S3, configure CloudFront distribution
- **GitHub Pages**: Use `gh-pages` package

**Configuration:**
```json
// package.json
{
  "homepage": "https://yourdomain.com",
  "scripts": {
    "deploy": "npm run build && gh-pages -d build"
  }
}
```

## Infrastructure Recommendations

### Small Scale (0-1K users)
- **Backend**: Single server (2 CPU, 4GB RAM)
- **Database**: MongoDB Atlas M0 (Free tier) or M10
- **Frontend**: Static hosting (Netlify/Vercel)
- **Cost**: ~$0-50/month

### Medium Scale (1K-10K users)
- **Backend**: 2-3 servers with load balancer (4 CPU, 8GB RAM each)
- **Database**: MongoDB Atlas M30 or M40
- **Frontend**: CDN (CloudFront/Cloudflare)
- **Caching**: Redis (ElastiCache or Redis Cloud)
- **Cost**: ~$200-500/month

### Large Scale (10K+ users)
- **Backend**: Auto-scaling group (8+ CPU, 16GB+ RAM)
- **Database**: MongoDB Atlas M50+ with replica sets
- **Frontend**: Global CDN with edge locations
- **Caching**: Redis cluster
- **Monitoring**: APM tools (New Relic, Datadog)
- **Cost**: $1000+/month

## Monitoring and Alerts

### Key Metrics to Monitor

**Backend:**
- Request rate and latency
- Error rate (4xx, 5xx)
- Database connection pool usage
- Memory and CPU usage
- JWT token generation/validation rate

**Database:**
- Query performance
- Connection count
- Storage usage
- Replication lag

**Frontend:**
- Page load times
- JavaScript errors
- API call success rate
- User session duration

### Recommended Tools

- **APM**: New Relic, Datadog, or Application Insights
- **Logging**: ELK Stack, Splunk, or CloudWatch Logs
- **Uptime Monitoring**: Pingdom, UptimeRobot, or StatusCake
- **Error Tracking**: Sentry, Rollbar, or Bugsnag

## Security Checklist

- [ ] Use HTTPS everywhere (SSL/TLS certificates)
- [ ] Implement rate limiting
- [ ] Add security headers (Helmet)
- [ ] Validate and sanitize all inputs
- [ ] Use parameterized queries (Mongoose handles this)
- [ ] Implement CORS properly (whitelist specific origins)
- [ ] Regular security updates for dependencies
- [ ] Use environment variables for secrets
- [ ] Implement proper error handling (don't leak sensitive info)
- [ ] Regular security audits (npm audit, Snyk)
- [ ] Enable MongoDB authentication
- [ ] Use strong JWT secrets
- [ ] Implement token refresh mechanism (optional enhancement)

## Backup and Disaster Recovery

### Database Backups
- **MongoDB Atlas**: Automatic daily backups (configurable retention)
- **Self-hosted**: Use `mongodump` for regular backups
- **Backup Strategy**: Daily full backups, hourly incremental (for critical data)

### Application Backups
- **Code**: Version control (Git)
- **Configuration**: Store in secure vault (AWS Secrets Manager, HashiCorp Vault)
- **Deployment**: Infrastructure as Code (Terraform, CloudFormation)

### Disaster Recovery Plan
1. Document recovery procedures
2. Test backups regularly
3. Maintain off-site backups
4. Define RTO (Recovery Time Objective) and RPO (Recovery Point Objective)
5. Regular disaster recovery drills

## Cost Optimization

1. **Right-sizing**: Monitor and adjust server sizes based on actual usage
2. **Reserved Instances**: Use reserved instances for predictable workloads
3. **Auto-scaling**: Scale down during low-traffic periods
4. **CDN Caching**: Reduce origin server load
5. **Database Optimization**: Proper indexing, query optimization
6. **Compression**: Enable gzip/brotli compression
7. **Image Optimization**: Compress and optimize images
8. **Code Splitting**: Reduce initial bundle size

## Next Steps for Production

1. Set up CI/CD pipeline (GitHub Actions, GitLab CI, Jenkins)
2. Implement automated testing (unit, integration, e2e)
3. Set up monitoring and alerting
4. Configure backups
5. Implement staging environment
6. Set up SSL certificates
7. Configure custom domain
8. Implement logging aggregation
9. Set up error tracking
10. Performance testing and optimization


