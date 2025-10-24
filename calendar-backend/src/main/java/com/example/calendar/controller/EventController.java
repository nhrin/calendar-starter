package com.example.calendar.controller;

import com.example.calendar.model.Event;
import com.example.calendar.repository.EventRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/events")
public class EventController {
    private final EventRepository eventRepository;

    public EventController(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    @PostMapping
    public Event create(@RequestBody Event event) {
        if (event.getEndDateTime().isBefore(event.getStartDateTime())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "endDateTime must be after startDateTime");
        }
        return eventRepository.save(event);
    }

    @GetMapping
    public List<Event> getAll() {
        return eventRepository.findAll();
    }

    @GetMapping("/{id}")
    public Event getById(@PathVariable("id") Long id) {
        return eventRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @PutMapping("/{id}")
    public Event update(@PathVariable("id") Long id, @RequestBody Event updated) {
        Event ev = eventRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        if (updated.getEndDateTime().isBefore(updated.getStartDateTime())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "endDateTime must be after startDateTime");
        }
        ev.setTitle(updated.getTitle());
        ev.setDescription(updated.getDescription());
        ev.setStartDateTime(updated.getStartDateTime());
        ev.setEndDateTime(updated.getEndDateTime());
        ev.setLocation(updated.getLocation());
        return eventRepository.save(ev);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable("id") Long id) {
        eventRepository.deleteById(id);
    }
}
