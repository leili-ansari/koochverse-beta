import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { CalendarDays, Check, X } from "lucide-react";

interface PropertyCalendarProps {
  propertyTitle: string;
  onDateSelect: (checkIn: Date, checkOut: Date) => void;
  minStayMonths?: number;
  bookedDates?: Date[];
}

export function PropertyCalendar({ 
  propertyTitle, 
  onDateSelect, 
  minStayMonths = 1, 
  bookedDates = [] 
}: PropertyCalendarProps) {
  const [checkInDate, setCheckInDate] = useState<Date | undefined>();
  const [checkOutDate, setCheckOutDate] = useState<Date | undefined>();
  const [isSelectingCheckOut, setIsSelectingCheckOut] = useState(false);

  // Calculate minimum check-out date (minimum stay months from check-in)
  const getMinCheckOutDate = (checkIn: Date) => {
    const minDate = new Date(checkIn);
    minDate.setMonth(minDate.getMonth() + minStayMonths);
    return minDate;
  };

  // Check if a date is booked
  const isDateBooked = (date: Date) => {
    return bookedDates.some(bookedDate => 
      date.toDateString() === bookedDate.toDateString()
    );
  };

  // Check if a date is disabled
  const isDateDisabled = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Disable past dates
    if (date < today) return true;
    
    // Disable booked dates
    if (isDateBooked(date)) return true;
    
    // If selecting check-out, disable dates before minimum check-out
    if (isSelectingCheckOut && checkInDate) {
      const minCheckOut = getMinCheckOutDate(checkInDate);
      if (date < minCheckOut) return true;
    }
    
    return false;
  };

  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return;

    if (!checkInDate || isSelectingCheckOut) {
      if (!checkInDate) {
        // Selecting check-in
        setCheckInDate(date);
        setIsSelectingCheckOut(true);
        setCheckOutDate(undefined);
      } else {
        // Selecting check-out
        setCheckOutDate(date);
        setIsSelectingCheckOut(false);
        onDateSelect(checkInDate, date);
      }
    } else {
      // Reset and start over
      setCheckInDate(date);
      setCheckOutDate(undefined);
      setIsSelectingCheckOut(true);
    }
  };

  const clearDates = () => {
    setCheckInDate(undefined);
    setCheckOutDate(undefined);
    setIsSelectingCheckOut(false);
  };

  const calculateStayDuration = () => {
    if (!checkInDate || !checkOutDate) return null;
    
    const diffTime = checkOutDate.getTime() - checkInDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const months = Math.floor(diffDays / 30);
    const days = diffDays % 30;
    
    return { months, days, totalDays: diffDays };
  };

  const duration = calculateStayDuration();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarDays className="w-5 h-5" />
          Select Your Stay Dates
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Minimum stay: {minStayMonths} month{minStayMonths > 1 ? 's' : ''} for {propertyTitle}
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Date Selection Status */}
        <div className="flex flex-wrap gap-2 items-center">
          <Badge variant={checkInDate ? "default" : "outline"}>
            Check-in: {checkInDate ? checkInDate.toLocaleDateString() : "Select date"}
          </Badge>
          <Badge variant={checkOutDate ? "default" : "outline"}>
            Check-out: {checkOutDate ? checkOutDate.toLocaleDateString() : "Select date"}
          </Badge>
          {checkInDate && !checkOutDate && (
            <Badge variant="secondary">
              Select check-out date (min {minStayMonths} month{minStayMonths > 1 ? 's' : ''})
            </Badge>
          )}
        </div>

        {/* Calendar */}
        <div className="flex justify-center">
          <Calendar
            mode="single"
            selected={isSelectingCheckOut ? checkOutDate : checkInDate}
            onSelect={handleDateSelect}
            disabled={isDateDisabled}
            className="rounded-md border"
          />
        </div>

        {/* Stay Duration Display */}
        {duration && (
          <div className="bg-muted/30 p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Stay Duration</h4>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-primary">{duration.months}</div>
                <div className="text-sm text-muted-foreground">Month{duration.months !== 1 ? 's' : ''}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">{duration.days}</div>
                <div className="text-sm text-muted-foreground">Extra Days</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">{duration.totalDays}</div>
                <div className="text-sm text-muted-foreground">Total Days</div>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={clearDates}
            className="flex-1"
            disabled={!checkInDate}
          >
            <X className="w-4 h-4 mr-2" />
            Clear Dates
          </Button>
          <Button 
            onClick={() => checkInDate && checkOutDate && onDateSelect(checkInDate, checkOutDate)}
            className="flex-1"
            disabled={!checkInDate || !checkOutDate}
          >
            <Check className="w-4 h-4 mr-2" />
            Confirm Dates
          </Button>
        </div>

        {/* Booking Legend */}
        <div className="text-xs text-muted-foreground space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-destructive rounded"></div>
            <span>Unavailable/Booked</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-muted rounded"></div>
            <span>Past dates</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary rounded"></div>
            <span>Selected dates</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}