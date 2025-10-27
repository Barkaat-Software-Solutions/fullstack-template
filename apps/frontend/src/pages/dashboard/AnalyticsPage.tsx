import React, { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  LinearProgress,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  Visibility,
  ThumbUp,
  Share,
  Download,
  FilterList,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  ComposedChart,
  Legend,
} from 'recharts';

// Sample data
const analyticsData = [
  { date: '2024-01-01', pageViews: 1200, uniqueVisitors: 800, bounceRate: 35, avgSessionDuration: 180 },
  { date: '2024-01-02', pageViews: 1500, uniqueVisitors: 950, bounceRate: 32, avgSessionDuration: 195 },
  { date: '2024-01-03', pageViews: 1100, uniqueVisitors: 750, bounceRate: 40, avgSessionDuration: 165 },
  { date: '2024-01-04', pageViews: 1800, uniqueVisitors: 1100, bounceRate: 28, avgSessionDuration: 210 },
  { date: '2024-01-05', pageViews: 2100, uniqueVisitors: 1300, bounceRate: 25, avgSessionDuration: 225 },
  { date: '2024-01-06', pageViews: 1900, uniqueVisitors: 1200, bounceRate: 30, avgSessionDuration: 200 },
  { date: '2024-01-07', pageViews: 2300, uniqueVisitors: 1450, bounceRate: 22, avgSessionDuration: 240 },
];

const topPages = [
  { page: '/dashboard', views: 15420, uniqueViews: 12340, bounceRate: 25, avgTime: '3:45' },
  { page: '/analytics', views: 8760, uniqueViews: 7240, bounceRate: 32, avgTime: '4:12' },
  { page: '/users', views: 6540, uniqueViews: 5890, bounceRate: 28, avgTime: '2:56' },
  { page: '/settings', views: 4320, uniqueViews: 3980, bounceRate: 45, avgTime: '1:34' },
  { page: '/reports', views: 3210, uniqueViews: 2890, bounceRate: 38, avgTime: '5:23' },
];

const deviceData = [
  { device: 'Desktop', sessions: 4500, percentage: 45, color: '#8884d8' },
  { device: 'Mobile', sessions: 3200, percentage: 32, color: '#82ca9d' },
  { device: 'Tablet', sessions: 2300, percentage: 23, color: '#ffc658' },
];

const locationData = [
  { country: 'United States', flag: '🇺🇸', sessions: 3500, percentage: 35 },
  { country: 'United Kingdom', flag: '🇬🇧', sessions: 2100, percentage: 21 },
  { country: 'Germany', flag: '🇩🇪', sessions: 1800, percentage: 18 },
  { country: 'France', flag: '🇫🇷', sessions: 1200, percentage: 12 },
  { country: 'Others', flag: '🌍', sessions: 1400, percentage: 14 },
];

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative';
  icon: React.ReactNode;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, change, changeType, icon }) => {
  return (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography color="textSecondary" gutterBottom variant="body2">
              {title}
            </Typography>
            <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', mb: 1 }}>
              {value}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              {changeType === 'positive' ? (
                <TrendingUp sx={{ color: 'success.main', fontSize: '1rem', mr: 0.5 }} />
              ) : (
                <TrendingDown sx={{ color: 'error.main', fontSize: '1rem', mr: 0.5 }} />
              )}
              <Typography
                variant="body2"
                sx={{
                  color: changeType === 'positive' ? 'success.main' : 'error.main',
                  fontWeight: 500,
                }}
              >
                {change}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ color: 'primary.main' }}>
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

const AnalyticsPage: React.FC = () => {
  const [timeRange, setTimeRange] = useState('7d');

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
          Analytics Dashboard
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Time Range</InputLabel>
            <Select
              value={timeRange}
              label="Time Range"
              onChange={(e) => setTimeRange(e.target.value)}
            >
              <MenuItem value="7d">Last 7 days</MenuItem>
              <MenuItem value="30d">Last 30 days</MenuItem>
              <MenuItem value="90d">Last 90 days</MenuItem>
              <MenuItem value="1y">Last year</MenuItem>
            </Select>
          </FormControl>
          <Tooltip title="Export Data">
            <IconButton>
              <Download />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* Key Metrics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Page Views"
            value="124.5K"
            change="+15.3%"
            changeType="positive"
            icon={<Visibility sx={{ fontSize: 40 }} />}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Unique Visitors"
            value="89.2K"
            change="+8.7%"
            changeType="positive"
            icon={<ThumbUp sx={{ fontSize: 40 }} />}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Bounce Rate"
            value="28.4%"
            change="-2.1%"
            changeType="positive"
            icon={<TrendingDown sx={{ fontSize: 40 }} />}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <MetricCard
            title="Avg. Session"
            value="3m 42s"
            change="+12.5%"
            changeType="positive"
            icon={<Share sx={{ fontSize: 40 }} />}
          />
        </Grid>
      </Grid>

      {/* Traffic Overview */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3 }}>
                Traffic Overview
              </Typography>
              <Box sx={{ height: 400 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={analyticsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="date" 
                      tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <RechartsTooltip />
                    <Legend />
                    <Area
                      yAxisId="left"
                      type="monotone"
                      dataKey="pageViews"
                      fill="#8884d8"
                      stroke="#8884d8"
                      fillOpacity={0.3}
                      name="Page Views"
                    />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="uniqueVisitors"
                      stroke="#82ca9d"
                      strokeWidth={3}
                      name="Unique Visitors"
                    />
                    <Bar
                      yAxisId="right"
                      dataKey="bounceRate"
                      fill="#ffc658"
                      name="Bounce Rate (%)"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Device & Location Analytics */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Device Analytics */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3 }}>
                Device Analytics
              </Typography>
              {deviceData.map((device) => (
                <Box key={device.device} sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">{device.device}</Typography>
                    <Typography variant="body2" color="textSecondary">
                      {device.sessions.toLocaleString()} ({device.percentage}%)
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={device.percentage}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: device.color,
                      },
                    }}
                  />
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>

        {/* Location Analytics */}
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3 }}>
                Top Locations
              </Typography>
              {locationData.map((location) => (
                <Box
                  key={location.country}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    py: 1.5,
                    borderBottom: '1px solid',
                    borderBottomColor: 'divider',
                    '&:last-child': {
                      borderBottom: 'none',
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Typography variant="h6">{location.flag}</Typography>
                    <Typography variant="body2">{location.country}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Typography variant="body2" color="textSecondary">
                      {location.sessions.toLocaleString()}
                    </Typography>
                    <Chip
                      label={`${location.percentage}%`}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  </Box>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Top Pages Table */}
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
            <Typography variant="h6">
              Top Pages
            </Typography>
            <IconButton size="small">
              <FilterList />
            </IconButton>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Page</TableCell>
                  <TableCell align="right">Views</TableCell>
                  <TableCell align="right">Unique Views</TableCell>
                  <TableCell align="right">Bounce Rate</TableCell>
                  <TableCell align="right">Avg. Time</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {topPages.map((page) => (
                  <TableRow key={page.page} hover>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                        {page.page}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2">
                        {page.views.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2">
                        {page.uniqueViews.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Chip
                        label={`${page.bounceRate}%`}
                        size="small"
                        color={page.bounceRate < 30 ? 'success' : page.bounceRate < 40 ? 'warning' : 'error'}
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2">
                        {page.avgTime}
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AnalyticsPage;