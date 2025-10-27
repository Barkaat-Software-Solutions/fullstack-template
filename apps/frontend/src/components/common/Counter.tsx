import React, { useState } from 'react'
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  TextField,
  Stack,
} from '@mui/material'
import { Add, Remove, Refresh } from '@mui/icons-material'
import { useSelector, useDispatch } from 'react-redux'

import { RootState } from '@store/index'
import {
  increment,
  decrement,
  incrementByAmount,
  reset,
} from '@store/slices/counterSlice'

const Counter: React.FC = () => {
  const [incrementAmount, setIncrementAmount] = useState(2)
  const count = useSelector((state: RootState) => state.counter.value)
  const dispatch = useDispatch()

  const handleIncrementByAmount = () => {
    dispatch(incrementByAmount(incrementAmount))
  }

  return (
    <Card sx={{ maxWidth: 400, mx: 'auto', mb: 4 }}>
      <CardContent>
        <Typography variant="h5" component="h3" gutterBottom align="center">
          Counter Demo
        </Typography>
        
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            my: 3,
          }}
        >
          <Typography
            variant="h2"
            component="div"
            sx={{
              fontSize: '3rem',
              fontWeight: 'bold',
              color: 'primary.main',
            }}
          >
            {count}
          </Typography>
        </Box>

        <Stack spacing={2}>
          <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
            <Button
              variant="contained"
              onClick={() => dispatch(increment())}
              startIcon={<Add />}
            >
              +1
            </Button>
            <Button
              variant="contained"
              onClick={() => dispatch(decrement())}
              startIcon={<Remove />}
            >
              -1
            </Button>
            <Button
              variant="outlined"
              onClick={() => dispatch(reset())}
              startIcon={<Refresh />}
            >
              Reset
            </Button>
          </Box>

          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <TextField
              type="number"
              value={incrementAmount}
              onChange={(e) => setIncrementAmount(Number(e.target.value) || 0)}
              size="small"
              sx={{ width: 100 }}
              inputProps={{ min: 0 }}
            />
            <Button
              variant="outlined"
              onClick={handleIncrementByAmount}
              disabled={incrementAmount === 0}
            >
              Add Amount
            </Button>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default Counter