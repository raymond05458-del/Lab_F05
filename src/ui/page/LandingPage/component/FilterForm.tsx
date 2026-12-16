import {FormControl, InputLabel, MenuItem, Paper, Select, TextField} from "@mui/material";

export default function FilterForm(){
    return(

        <Paper component = "form"
            sx={{
                my:3,
                p:3
            }}
        >
            <TextField label="District" variant="outlined" fullWidth/>

            <FormControl
                fullWidth
                sx = {{
                    mt:2
                    }}
            >
                <InputLabel id="demo-simple-select-label">Vehicle Type</InputLabel>
                <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value="privateCar"
                    label="Vehicle Type"
                    // onChange={handleChange}
                >
                    <MenuItem value="privateCar">Private Car</MenuItem>
                    <MenuItem value="LGV">LGV</MenuItem>
                    <MenuItem value="HGV">HGV</MenuItem>
                    <MenuItem value="coach">Coach</MenuItem>
                    <MenuItem value="motorcycle">Motor Cycle</MenuItem>

                </Select>
            </FormControl>

        </Paper>
    )
}