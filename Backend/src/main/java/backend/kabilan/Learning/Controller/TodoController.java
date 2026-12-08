package backend.kabilan.Learning.Controller;

import backend.kabilan.Learning.Service.TodoService;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import backend.kabilan.Learning.models.Todo;

import java.util.List;

@RestController
@RequestMapping("/todo")
@Slf4j
public class TodoController {
    @Autowired
    private TodoService todoService;

    @GetMapping("/get")
    ResponseEntity<List<Todo>> getTodos() {
        return new ResponseEntity<>(todoService.getTodos(), HttpStatus.OK);
    }

    @ApiResponses(value = {
            @ApiResponse(responseCode = "200" , description = "Todo Retrieved Successfully"),
            @ApiResponse(responseCode = "404" , description = "No Todo Found")
    })

    @GetMapping("/{id}")
    ResponseEntity<Todo> getTodoByID(@PathVariable long id) {
        try {
            Todo createdTodo = todoService.getTodoById(id);
            return new ResponseEntity<>(createdTodo, HttpStatus.OK);
        } catch (RuntimeException exception) {
            log.info("Error");
            log.warn("");
            log.error("",exception);
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/page")
    ResponseEntity<Page<Todo>> getTodosPaged(@RequestParam int page, @RequestParam int size) {
        return new ResponseEntity<>(todoService.getAllTodosPages(page, size), HttpStatus.OK);
    }

    @GetMapping("")
    String getTodoByReqParams(@RequestParam("id") int id) {
        return "Todo with ID: " + id;
    }

    @PostMapping("/create")
    ResponseEntity<Todo> createUser(@RequestBody Todo todo) {
        return new ResponseEntity<>(todoService.createTodo(todo), HttpStatus.CREATED);
    }

    @PutMapping("/update")
    ResponseEntity<Todo> updateTodoByID(@RequestBody Todo todo) {
        return new ResponseEntity<>(todoService.updateTodo(todo), HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    void deleteTodoByID(@PathVariable Long id) {
        todoService.deleteTodoById(id);
    }

}
