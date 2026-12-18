import React from 'react'
import Stack from 'react-bootstrap/Stack';
import Button from 'react-bootstrap/Button';
export default function IncidentPanal() {
  return (
    <div>
        <Stack direction="horizontal" gap={3} id='panalHeaderStack'>
            <div className="p-2"></div>
            <div className="p-2 ms-auto"></div>
            <div className="vr" />
            <div className="p-2">
                <Button
                variant='warning'
                id='closePanalBtn'
                >CLOSE</Button>

            </div>
        </Stack>
        <div>
            <Stack gap={3}>
                <div className="p-2">
                    {/* CATEGORY */}
                </div>
                <div className="p-2">
                    {/* LOCATION */}
                </div>
                <div className="p-2">
                    {/* ADDRESS */}
                </div>
            </Stack>
            <Stack gap={3}>
                <div className="p-2">
                    {/* DESCRIPTION */}
                </div>
                <div className="p-2">
                    {/* ADDRESS */}
                </div>
                <div className="p-2">Third item</div>
            </Stack>
        </div>
    </div>
  )
}
